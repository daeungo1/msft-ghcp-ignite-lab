#!/usr/bin/env node
// Copyright (c) Microsoft Corporation.
// SPDX-License-Identifier: MIT
//
// hol: GHCP Ignite Lab helper. Run `hol help` for commands.

import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const LAB_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const WORKSPACE = join(LAB_ROOT, 'workspace');
const RUNS = join(LAB_ROOT, '.runs');
const REFERENCE = join(LAB_ROOT, 'reference', 'team-notice');
const LAB_PLUGIN = join(LAB_ROOT, 'plugins', 'team-web-standards');
const KEEP_IN_WORKSPACE = new Set(['REQUIREMENT.md', '.git', '.vscode']);
const PLUGIN_NAME = 'team-web-standards';
const isWindows = process.platform === 'win32';

const color = (code, text) => (process.stdout.isTTY && !process.env.NO_COLOR ? `\u001b[${code}m${text}\u001b[0m` : text);
const ok = (text) => console.log(`${color('32', 'OK  ')} ${text}`);
const warn = (text) => console.log(`${color('33', 'WARN')} ${text}`);
const fail = (text) => console.log(`${color('31', 'FAIL')} ${text}`);

/** Windows needs a shell for npm/uv shims; pass one quoted command line to avoid DEP0190. */
function commandLine(command, args) {
  return [command, ...args.map((arg) => (/[\s"]/.test(arg) ? `"${arg.replace(/"/g, '\\"')}"` : arg))].join(' ');
}

function spawnPortable(command, args, options) {
  return isWindows ? spawnSync(commandLine(command, args), { ...options, shell: true }) : spawnSync(command, args, options);
}

function run(command, args, options = {}) {
  const result = spawnPortable(command, args, { encoding: 'utf8', ...options });
  return { ok: result.status === 0, out: `${result.stdout ?? ''}${result.stderr ?? ''}`.trim(), status: result.status };
}

function runVisible(command, args, cwd) {
  console.log(color('2', `$ ${[command, ...args].join(' ')}`));
  const result = spawnPortable(command, args, { cwd, stdio: 'inherit' });
  return result.status === 0;
}

function version(command, args = ['--version']) {
  const result = run(command, args);
  return result.ok ? result.out.split(/\r?\n/)[0] : undefined;
}

function workspaceEntries() {
  return existsSync(WORKSPACE) ? readdirSync(WORKSPACE).filter((name) => !KEEP_IN_WORKSPACE.has(name)) : [];
}

function gitInit(directory) {
  run('git', ['init', '-q', '-b', 'main'], { cwd: directory });
  run('git', ['add', '-A'], { cwd: directory });
  const identity = run('git', ['config', 'user.email'], { cwd: directory }).ok
    ? []
    : ['-c', 'user.name=GHCP Lab', '-c', 'user.email=lab@example.com'];
  run('git', [...identity, 'commit', '-q', '-m', 'chore: start lab workspace', '--allow-empty'], { cwd: directory });
}

/** Finds an installed team-web-standards plugin, falling back to the copy in this repository. */
function findPlugin() {
  if (process.env.TEAM_WEB_STANDARDS_PLUGIN && existsSync(join(process.env.TEAM_WEB_STANDARDS_PLUGIN, 'plugin.json'))) {
    return { root: process.env.TEAM_WEB_STANDARDS_PLUGIN, source: 'TEAM_WEB_STANDARDS_PLUGIN' };
  }
  const home = homedir();
  const roots = [
    join(home, '.copilot', 'installed-plugins'),
    join(home, '.vscode-server'),
    join(home, '.vscode-remote'),
    join(home, '.vscode'),
    process.env.APPDATA ? join(process.env.APPDATA, 'Code') : '',
  ].filter((root) => root && existsSync(root));
  for (const root of roots) {
    const found = searchPlugin(root, 6);
    if (found) {
      return { root: found, source: 'installed plugin' };
    }
  }
  return { root: LAB_PLUGIN, source: 'lab repository copy' };
}

function searchPlugin(directory, depth) {
  if (depth < 0) {
    return undefined;
  }
  let entries;
  try {
    entries = readdirSync(directory, { withFileTypes: true });
  } catch {
    return undefined;
  }
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name === 'node_modules' || entry.name.startsWith('.git')) {
      continue;
    }
    const candidate = join(directory, entry.name);
    if (entry.name === PLUGIN_NAME && existsSync(join(candidate, 'plugin.json')) && existsSync(join(candidate, 'speckit-preset'))) {
      return candidate;
    }
    const nested = searchPlugin(candidate, depth - 1);
    if (nested) {
      return nested;
    }
  }
  return undefined;
}

async function loadRules(pluginRoot) {
  return import(pathToFileURL(join(pluginRoot, 'skills', 'team-check', 'scripts', 'rules.mjs')).href);
}

function doctor() {
  let failures = 0;
  const node = process.versions.node.split('.').map(Number);
  if (node[0] > 22 || (node[0] === 22 && node[1] >= 12)) {
    ok(`Node.js ${process.versions.node}`);
  } else {
    fail(`Node.js ${process.versions.node} (22.12 이상 필요)`);
    failures += 1;
  }
  const checks = [
    ['npm', ['--version'], true, 'npm'],
    ['git', ['--version'], true, 'git'],
    ['uv', ['--version'], true, 'uv (backend Python 환경)'],
    ['specify', ['--version'], true, 'Spec Kit CLI (specify)'],
    ['copilot', ['--version'], false, 'GitHub Copilot CLI (선택)'],
  ];
  for (const [command, args, required, label] of checks) {
    const found = version(command, args);
    if (found) {
      ok(`${label}: ${found}`);
    } else if (required) {
      fail(`${label}: 찾을 수 없음`);
      failures += 1;
    } else {
      warn(`${label}: 찾을 수 없음 (VS Code Chat으로 진행하면 필요 없음)`);
    }
  }
  const python = run('uv', ['run', '--no-project', '--python', '3.12', 'python', '--version']);
  if (python.ok) {
    ok(`Python: ${python.out.split(/\r?\n/).pop()}`);
  } else {
    warn('Python 3.12를 uv로 찾지 못했습니다. `uv python install 3.12`를 실행하세요.');
  }
  if (existsSync(join(WORKSPACE, '.git'))) {
    const extra = workspaceEntries();
    ok(`workspace: ${relative(LAB_ROOT, WORKSPACE)} (${extra.length ? `${extra.length}개 항목` : '깨끗함'})`);
  } else {
    fail('workspace가 준비되지 않았습니다. `hol setup`을 실행하세요.');
    failures += 1;
  }
  const plugin = findPlugin();
  if (plugin.source === 'installed plugin') {
    ok(`team-web-standards plugin 설치됨: ${plugin.root}`);
  } else {
    warn('team-web-standards plugin은 아직 설치 전입니다 (Lab 02에서 설치).');
  }
  console.log('');
  console.log(failures ? color('31', `점검 실패 ${failures}건. facilitator에게 알려 주세요.`) : color('32', '모든 필수 항목이 준비됐습니다.'));
  process.exitCode = failures ? 1 : 0;
}

function setup() {
  mkdirSync(WORKSPACE, { recursive: true });
  if (!existsSync(join(WORKSPACE, 'REQUIREMENT.md'))) {
    cpSync(join(LAB_ROOT, 'lab', 'REQUIREMENT.md'), join(WORKSPACE, 'REQUIREMENT.md'));
  }
  if (!existsSync(join(WORKSPACE, '.git'))) {
    gitInit(WORKSPACE);
    ok(`workspace 준비: ${WORKSPACE}`);
  } else {
    ok(`workspace 이미 준비됨: ${WORKSPACE}`);
  }
}

function park(name, force) {
  if (!name || !/^[\w.-]+$/.test(name)) {
    fail('사용법: hol park <이름>   예: hol park run-a');
    process.exitCode = 1;
    return;
  }
  const entries = workspaceEntries();
  if (entries.length === 0) {
    warn('workspace에 옮길 결과가 없습니다.');
    return;
  }
  const destination = join(RUNS, name);
  if (existsSync(destination)) {
    if (!force) {
      fail(`${relative(LAB_ROOT, destination)}이 이미 있습니다. 덮어쓰려면 hol park ${name} --force`);
      process.exitCode = 1;
      return;
    }
    rmSync(destination, { recursive: true, force: true });
  }
  mkdirSync(destination, { recursive: true });
  try {
    for (const entry of [...entries, '.git']) {
      if (existsSync(join(WORKSPACE, entry))) {
        renameSync(join(WORKSPACE, entry), join(destination, entry));
      }
    }
  } catch (error) {
    fail(`옮기지 못했습니다: ${error.message}. 실행 중인 dev server(Ctrl+C)를 멈춘 뒤 다시 실행하세요.`);
    process.exitCode = 1;
    return;
  }
  cpSync(join(WORKSPACE, 'REQUIREMENT.md'), join(destination, 'REQUIREMENT.md'));
  gitInit(WORKSPACE);
  ok(`${entries.length}개 항목을 ${relative(LAB_ROOT, destination)}로 옮겼습니다.`);
  ok('workspace를 처음 상태(REQUIREMENT.md만 있음)로 되돌렸습니다.');
}

function init() {
  if (!version('specify')) {
    fail('specify CLI가 없습니다. hol doctor로 환경을 확인하세요.');
    process.exitCode = 1;
    return;
  }
  const plugin = findPlugin();
  const preset = join(plugin.root, 'speckit-preset');
  console.log(`team preset: ${preset} (${plugin.source})`);
  if (plugin.source !== 'installed plugin') {
    warn('설치된 plugin을 찾지 못해 lab 저장소의 같은 version을 사용합니다.');
  }
  const args = ['init', '--here', '--force', '--non-interactive', '--integration', 'copilot', '--script', isWindows ? 'ps' : 'sh', '--preset', preset];
  if (!runVisible('specify', args, WORKSPACE)) {
    fail('specify init이 실패했습니다. 위 출력을 확인하세요.');
    process.exitCode = 1;
    return;
  }
  const constitution = join(WORKSPACE, '.specify', 'memory', 'constitution.md');
  const text = existsSync(constitution) ? readFileSync(constitution, 'utf8') : '';
  const skills = existsSync(join(WORKSPACE, '.github', 'skills'))
    ? readdirSync(join(WORKSPACE, '.github', 'skills')).filter((name) => name.startsWith('speckit-'))
    : [];
  console.log('');
  if (text.includes('team-web-standards')) {
    ok('팀 constitution이 배치됐습니다: .specify/memory/constitution.md');
  } else {
    fail('constitution에 팀 원칙이 없습니다. facilitator에게 알려 주세요.');
    process.exitCode = 1;
  }
  if (skills.length > 0) {
    ok(`Spec Kit skill ${skills.length}개: ${skills.map((name) => `/${name}`).join(', ')}`);
  } else {
    fail('.github/skills/speckit-* 가 없습니다.');
    process.exitCode = 1;
  }
  console.log('\n다음: Copilot Chat에서 /speckit-specify 를 실행합니다 (labs/03-spec-plan-tasks.md).');
}

async function check(target, extra) {
  const plugin = findPlugin();
  const script = join(plugin.root, 'skills', 'team-check', 'scripts', 'check.mjs');
  const directory = resolve(target ?? WORKSPACE);
  const result = spawnSync(process.execPath, [script, directory, ...extra], { stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
}

async function compare(left, right, runTests) {
  const plugin = findPlugin();
  const { runChecks, loadProfile } = await loadRules(plugin.root);
  const a = resolve(left ?? join(RUNS, 'run-a'));
  const b = resolve(right ?? WORKSPACE);
  for (const directory of [a, b]) {
    if (!existsSync(directory)) {
      fail(`${directory}가 없습니다. 먼저 hol park run-a 로 Run A를 보관하세요.`);
      process.exitCode = 1;
      return;
    }
  }
  const profile = loadProfile();
  const resultsA = runChecks(a, { runTests });
  const resultsB = runChecks(b, { runTests });
  const nameA = relative(LAB_ROOT, a) || a;
  const nameB = relative(LAB_ROOT, b) || b;
  const mark = (pass) => (pass ? color('32', 'PASS') : color('31', 'FAIL'));
  console.log(`Team Check 비교 — ${profile.name} ${profile.version}\n`);
  console.log(`      A: ${nameA}\n      B: ${nameB}\n`);
  console.log(' #   A     B     항목');
  resultsA.forEach((result, index) => {
    console.log(`${String(index + 1).padStart(2, '0')}  ${mark(result.pass)}  ${mark(resultsB[index].pass)}  ${result.title}`);
  });
  const score = (results) => results.filter((result) => result.pass).length;
  console.log(`\n점수  A ${score(resultsA)}/12   B ${score(resultsB)}/12`);
}

function checkpoint(stage) {
  if (stage === 'plan') {
    const target = join(WORKSPACE, 'specs', '001-team-notice');
    mkdirSync(target, { recursive: true });
    for (const file of ['spec.md', 'plan.md']) {
      cpSync(join(REFERENCE, 'specs', '001-team-notice', file), join(target, file));
    }
    ok('specs/001-team-notice/spec.md, plan.md를 복사했습니다. 이어서 /speckit-tasks 를 실행하세요.');
    return;
  }
  if (stage === 'app') {
    for (const entry of readdirSync(REFERENCE)) {
      if (['node_modules', '.venv', 'dist'].includes(entry)) {
        continue;
      }
      cpSync(join(REFERENCE, entry), join(WORKSPACE, entry), {
        recursive: true,
        force: true,
        filter: (source) => !/[\\/](node_modules|\.venv|dist|__pycache__|data)([\\/]|$)/.test(relative(REFERENCE, source)),
      });
    }
    ok('완성본(reference/team-notice)을 workspace에 복사했습니다.');
    runVisible('npm', ['run', 'setup'], WORKSPACE);
    console.log('\n다음: npm run dev 로 화면을 확인하고 /team-check 를 실행하세요.');
    return;
  }
  fail('사용법: hol checkpoint plan | app');
  process.exitCode = 1;
}

function help() {
  console.log(`hol — GHCP Ignite Lab helper

  hol doctor              실습 환경 점검
  hol setup               workspace 준비 (REQUIREMENT.md, git)
  hol park <이름>         workspace 결과를 .runs/<이름>으로 보관하고 처음 상태로 되돌림
  hol init                Spec Kit + team preset 초기화 (specify init --preset)
  hol check [폴더]        Team Check 12항목 (기본: workspace, --fast 로 테스트 실행 생략)
  hol compare [A] [B]     두 결과를 나란히 비교 (기본: .runs/run-a 와 workspace)
  hol checkpoint plan     완성된 spec.md, plan.md로 합류
  hol checkpoint app      완성된 앱으로 합류 (구현이 늦을 때)
`);
}

const [command, ...rest] = process.argv.slice(2);
const flags = rest.filter((value) => value.startsWith('-'));
const positional = rest.filter((value) => !value.startsWith('-'));

switch (command) {
  case 'doctor':
    doctor();
    break;
  case 'setup':
    setup();
    break;
  case 'park':
    park(positional[0], flags.includes('--force'));
    break;
  case 'init':
    init();
    break;
  case 'check':
    await check(positional[0], flags);
    break;
  case 'compare':
    await compare(positional[0], positional[1], !flags.includes('--fast'));
    break;
  case 'checkpoint':
    checkpoint(positional[0]);
    break;
  default:
    help();
}
