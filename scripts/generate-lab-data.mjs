#!/usr/bin/env node
// Copyright (c) Microsoft Corporation.
// SPDX-License-Identifier: MIT
//
// Generates the fictional Contoso agent-usage CSV files used by the lab (lab/data/).
// The output is deterministic: the same seed always produces the same bytes.
//
//   node scripts/generate-lab-data.mjs            # writes lab/data and workspace/data
//   node scripts/generate-lab-data.mjs <dir>      # writes only <dir>
//
// Every number is made up. The data contains a few deliberate "stories" that a good dashboard
// should surface; assertStories() fails the generation if a story is missing.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DATA_FILES = ['departments.csv', 'models.csv', 'agents.csv', 'usage_daily.csv', 'active_users_daily.csv'];
export const FIRST_DAY = '2026-10-02';
export const LAST_DAY = '2026-11-30';
export const THRESHOLDS = { errorRate: 0.02, throttleRate: 0.05, budgetWarn: 0.9, staleReviewDays: 90 };

const SEED = 20261209;

const DEPARTMENTS = [
  { id: 'platform', name: '플랫폼 엔지니어링', headcount: 120, adoption: 0.78, budgetRatio: 0.93 },
  { id: 'product', name: '제품 개발', headcount: 180, adoption: 0.72, budgetRatio: 0.78 },
  { id: 'support', name: '고객 지원', headcount: 95, adoption: 0.64, budgetRatio: 0.71 },
  { id: 'sales', name: '영업', headcount: 70, adoption: 0.52, budgetRatio: 1.16 },
  { id: 'marketing', name: '마케팅', headcount: 45, adoption: 0.58, budgetRatio: 0.62 },
  { id: 'finance', name: '재무', headcount: 28, adoption: 0.46, budgetRatio: 0.55 },
];

// Prices are illustrative values used only to compute the fictional cost column.
const MODELS = [
  { id: 'mai-code-2', name: 'MAI Code 2', tier: 'economy', input: 1, output: 5, inTokens: 5200, outTokens: 720, errorRate: 0.008 },
  { id: 'copilot-fusion', name: 'Copilot Fusion', tier: 'standard', input: 1.5, output: 7.5, inTokens: 6100, outTokens: 820, errorRate: 0.009 },
  { id: 'claude-opus-5.5', name: 'Claude Opus 5.5', tier: 'premium', input: 4, output: 20, inTokens: 9100, outTokens: 1210, errorRate: 0.005 },
  { id: 'gpt-6.1-sol', name: 'GPT-6.1 Sol', tier: 'premium', input: 5, output: 25, inTokens: 8800, outTokens: 1120, errorRate: 0.007 },
];

// [id, name, department, owner, model, permission, scopes, approval, lastReviewed, baseRequests, revokedOn]
const AGENTS = [
  ['agt-01', 'PR 리뷰 도우미', 'platform', '한지민', 'mai-code-2', 'write', 'repo:read;pull_requests:write', 'approved', '2026-10-20', 2100],
  ['agt-02', '장애 요약 봇', 'platform', '오세훈', 'copilot-fusion', 'read', 'logs:read;incidents:read', 'approved', '2026-09-15', 980],
  ['agt-03', '인프라 변경 agent', 'platform', '박도윤', 'gpt-6.1-sol', 'admin', 'infra:admin;secrets:read', 'pending', '2026-11-25', 260],
  ['agt-04', '테스트 생성기', 'platform', '한지민', 'mai-code-2', 'write', 'repo:write', 'approved', '2026-06-30', 1650],
  ['agt-05', '스펙 작성 도우미', 'product', '이서연', 'claude-opus-5.5', 'write', 'docs:read;docs:write', 'approved', '2026-11-02', 420],
  ['agt-06', '코드 마이그레이션 agent', 'product', '정우진', 'gpt-6.1-sol', 'write', 'repo:write;pull_requests:write', 'approved', '2026-10-05', 380],
  ['agt-07', 'UI 카피 검수기', 'product', '이서연', 'mai-code-2', 'read', 'repo:read', 'approved', '2026-11-10', 1480],
  ['agt-08', '릴리스 노트 작성기', 'product', '최유나', 'copilot-fusion', 'write', 'repo:read;releases:write', 'approved', '2026-07-01', 620],
  ['agt-09', '고객 문의 분류기', 'support', '강하은', 'mai-code-2', 'read', 'tickets:read', 'approved', '2026-10-28', 2300],
  ['agt-10', '답변 초안 작성기', 'support', '윤시우', 'copilot-fusion', 'write', 'tickets:write;kb:read', 'approved', '2026-09-30', 1250],
  ['agt-11', '환불 처리 agent', 'support', '강하은', 'claude-opus-5.5', 'admin', 'billing:admin;tickets:write', 'approved', '2026-08-01', 150],
  ['agt-12', 'VOC 요약 봇', 'support', '윤시우', 'mai-code-2', 'read', 'tickets:read;surveys:read', 'approved', '2026-11-15', 900],
  ['agt-13', '제안서 작성 agent', 'sales', '김민준', 'claude-opus-5.5', 'write', 'crm:read;docs:write', 'approved', '2026-10-12', 520],
  ['agt-14', 'CRM 정리 봇', 'sales', '조예린', 'gpt-6.1-sol', 'admin', 'crm:admin', 'pending', '2026-11-18', 90],
  ['agt-15', '견적서 초안 작성기', 'sales', '김민준', 'claude-opus-5.5', 'write', 'crm:read;quotes:write', 'approved', '2026-10-01', 330],
  ['agt-16', '미팅 요약 봇', 'sales', '조예린', 'mai-code-2', 'read', 'calendar:read;crm:read', 'revoked', '2026-11-20', 760],
  ['agt-17', '캠페인 카피 생성기', 'marketing', '송지아', 'copilot-fusion', 'write', 'cms:write', 'approved', '2026-10-18', 540],
  ['agt-18', 'SNS 모니터링 봇', 'marketing', '임태오', 'mai-code-2', 'read', 'social:read', 'approved', '2026-09-02', 820],
  ['agt-19', '이미지 설명 생성기', 'marketing', '송지아', 'gpt-6.1-sol', 'read', 'assets:read', 'pending', '2026-11-22', 120],
  ['agt-20', '뉴스레터 편집 agent', 'marketing', '임태오', 'mai-code-2', 'write', 'cms:write;mail:send', 'approved', '2026-05-20', 380],
  ['agt-21', '경비 검증 agent', 'finance', '배수아', 'copilot-fusion', 'read', 'expenses:read', 'approved', '2026-10-25', 300],
  ['agt-22', '월말 결산 도우미', 'finance', '남궁현', 'claude-opus-5.5', 'write', 'ledger:write', 'approved', '2026-11-05', 110],
  ['agt-23', '인보이스 추출기', 'finance', '배수아', 'mai-code-2', 'read', 'invoices:read', 'approved', '2026-11-12', 520],
  ['agt-24', '예산 시뮬레이터', 'finance', '남궁현', 'gpt-6.1-sol', 'admin', 'ledger:admin;budget:write', 'revoked', '2026-10-15', 60, '2026-10-15'],
];

const SECONDARY_MODEL = {
  'mai-code-2': 'copilot-fusion',
  'copilot-fusion': 'mai-code-2',
  'claude-opus-5.5': 'mai-code-2',
  'gpt-6.1-sol': 'copilot-fusion',
};

/** Deterministic PRNG (mulberry32). */
function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function days() {
  const result = [];
  const cursor = new Date(`${FIRST_DAY}T00:00:00Z`);
  const end = new Date(`${LAST_DAY}T00:00:00Z`);
  while (cursor <= end) {
    result.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return result;
}

const isWeekend = (date) => [0, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay());

/** Incident windows that the reliability widgets should reveal. */
function errorRateFor(model, date) {
  if (model.id === 'copilot-fusion' && date === '2026-11-24') return 0.105;
  if (model.id === 'copilot-fusion' && date === '2026-11-25') return 0.07;
  return model.errorRate;
}

// Premium models hit the organization quota on 11-17..19 (alert) and come close on 11-10 (warn).
function throttleRateFor(model, date) {
  const premium = model.tier === 'premium';
  if (['2026-11-17', '2026-11-18', '2026-11-19'].includes(date)) return premium ? 0.42 : 0.015;
  if (date === '2026-11-10') return premium ? 0.3 : 0.008;
  return 0.006;
}

function csv(header, rows) {
  const escape = (value) => {
    const text = String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return `${[header, ...rows].map((row) => row.map(escape).join(',')).join('\n')}\n`;
}

const round = (value, digits) => Number(value.toFixed(digits));

export function generateLabData() {
  const rand = random(SEED);
  const noise = (spread) => 1 - spread + rand() * spread * 2;
  const calendar = days();
  const models = new Map(MODELS.map((model) => [model.id, model]));

  const usage = [];
  calendar.forEach((date, index) => {
    const weekday = isWeekend(date) ? 0.3 : 1;
    const growth = 1 + 0.006 * index;
    for (const [id, , department, , primary, , , , , baseRequests, revokedOn] of AGENTS) {
      if (revokedOn && date > revokedOn) {
        continue;
      }
      const total = Math.round(baseRequests * weekday * growth * noise(0.15));
      const split = [
        [primary, Math.round(total * 0.86)],
        [SECONDARY_MODEL[primary], total - Math.round(total * 0.86)],
      ];
      for (const [modelId, requests] of split) {
        if (requests <= 0) {
          continue;
        }
        const model = models.get(modelId);
        const inputTokens = Math.round(requests * model.inTokens * noise(0.12));
        const outputTokens = Math.round(requests * model.outTokens * noise(0.12));
        const cost = (inputTokens * model.input + outputTokens * model.output) / 1_000_000;
        const errors = Math.round(requests * errorRateFor(model, date) * noise(0.25));
        const throttled = Math.round(requests * throttleRateFor(model, date) * noise(0.25));
        usage.push([date, id, department, modelId, requests, inputTokens, outputTokens, round(cost, 4), errors, throttled]);
      }
    }
  });

  const activeUsers = [];
  calendar.forEach((date, index) => {
    const weekday = isWeekend(date) ? 0.18 : 1;
    const growth = 1 + 0.004 * index;
    for (const department of DEPARTMENTS) {
      activeUsers.push([date, department.id, Math.max(1, Math.round(department.headcount * department.adoption * weekday * growth * noise(0.05)))]);
    }
  });

  // Monthly budgets are set from the last 30 days so each department lands on its intended ratio.
  const last30 = calendar.slice(-30);
  const costLast30 = (department) =>
    usage.filter((row) => row[2] === department && last30.includes(row[0])).reduce((sum, row) => sum + row[7], 0);
  const departments = DEPARTMENTS.map((department) => [
    department.id,
    department.name,
    department.headcount,
    Math.round(costLast30(department.id) / department.budgetRatio / 50) * 50,
  ]);

  const files = {
    'departments.csv': csv(['department_id', 'department_name', 'headcount', 'monthly_budget_usd'], departments),
    'models.csv': csv(['model_id', 'model_name', 'tier'], MODELS.map((model) => [model.id, model.name, model.tier])),
    'agents.csv': csv(
      ['agent_id', 'agent_name', 'department_id', 'owner', 'primary_model', 'permission_level', 'scopes', 'approval_status', 'last_reviewed'],
      AGENTS.map((agent) => agent.slice(0, 9)),
    ),
    'usage_daily.csv': csv(
      ['date', 'agent_id', 'department_id', 'model_id', 'requests', 'input_tokens', 'output_tokens', 'cost_usd', 'errors', 'throttled'],
      usage,
    ),
    'active_users_daily.csv': csv(['date', 'department_id', 'active_users'], activeUsers),
  };
  assertStories({ usage, departments, last30 });
  return files;
}

/** Fails loudly if a dashboard story is missing from the generated data. */
function assertStories({ usage, departments, last30 }) {
  const byDay = new Map();
  for (const [date, , , , requests, , , , errors, throttled] of usage) {
    const day = byDay.get(date) ?? { requests: 0, errors: 0, throttled: 0 };
    day.requests += requests;
    day.errors += errors;
    day.throttled += throttled;
    byDay.set(date, day);
  }
  const errorDays = [...byDay].filter(([, day]) => day.errors / day.requests > THRESHOLDS.errorRate).map(([date]) => date);
  const throttleDays = [...byDay].filter(([, day]) => day.throttled / day.requests > THRESHOLDS.throttleRate).map(([date]) => date);
  const expect = (condition, message) => {
    if (process.env.LAB_DATA_DEBUG) {
      console.error(`${condition ? 'ok  ' : 'MISS'} ${message}`);
    } else if (!condition) {
      throw new Error(`lab data story missing: ${message}`);
    }
  };
  expect(JSON.stringify(errorDays) === JSON.stringify(['2026-11-24', '2026-11-25']), `error-rate days ${errorDays.join(', ')}`);
  expect(
    JSON.stringify(throttleDays) === JSON.stringify(['2026-11-17', '2026-11-18', '2026-11-19']),
    `throttle-rate days ${throttleDays.join(', ')}`,
  );
  const ratio = (id) => {
    const cost = usage.filter((row) => row[2] === id && last30.includes(row[0])).reduce((sum, row) => sum + row[7], 0);
    return cost / departments.find((row) => row[0] === id)[3];
  };
  expect(ratio('sales') > 1, `sales over budget (${ratio('sales').toFixed(2)})`);
  expect(ratio('platform') >= THRESHOLDS.budgetWarn && ratio('platform') < 1, `platform near budget (${ratio('platform').toFixed(2)})`);
  expect(
    DEPARTMENTS.filter((department) => !['sales', 'platform'].includes(department.id)).every((department) => ratio(department.id) < THRESHOLDS.budgetWarn),
    'other departments under budget',
  );
  const tokens = (modelId) => usage.filter((row) => row[3] === modelId && last30.includes(row[0])).reduce((sum, row) => sum + row[5] + row[6], 0);
  const cost = (modelId) => usage.filter((row) => row[3] === modelId && last30.includes(row[0])).reduce((sum, row) => sum + row[7], 0);
  const economyTokens = tokens('mai-code-2') / MODELS.reduce((sum, model) => sum + tokens(model.id), 0);
  const economyCost = cost('mai-code-2') / MODELS.reduce((sum, model) => sum + cost(model.id), 0);
  expect(economyTokens > 0.45 && economyCost < 0.35, `economy model share tokens ${economyTokens.toFixed(2)} cost ${economyCost.toFixed(2)}`);
}

const README = `# Lab data — Contoso agent usage (가상 데이터)

Agent Governance Dashboard 실습용 CSV입니다. **모든 이름과 수치는 가상**이며, 비용은 예시 단가로
계산한 값입니다. 실제 model 단가가 아닙니다.

| 파일 | 행 | 내용 |
|---|---|---|
| \`departments.csv\` | 부서 | \`department_id\`, \`department_name\`, \`headcount\`, \`monthly_budget_usd\` (월 AI 예산) |
| \`models.csv\` | model | \`model_id\`, \`model_name\`, \`tier\` (\`premium\`, \`standard\`, \`economy\`) |
| \`agents.csv\` | agent | \`agent_id\`, \`agent_name\`, \`department_id\`, \`owner\`, \`primary_model\`, \`permission_level\` (\`read\`, \`write\`, \`admin\`), \`scopes\` (\`;\` 구분), \`approval_status\` (\`approved\`, \`pending\`, \`revoked\`), \`last_reviewed\` |
| \`usage_daily.csv\` | 날짜 × agent × model | \`date\`, \`agent_id\`, \`department_id\`, \`model_id\`, \`requests\`, \`input_tokens\`, \`output_tokens\`, \`cost_usd\`, \`errors\`, \`throttled\` |
| \`active_users_daily.csv\` | 날짜 × 부서 | \`date\`, \`department_id\`, \`active_users\` |

* 기간: ${FIRST_DAY} ~ ${LAST_DAY} (60일). 데이터의 마지막 날이 "오늘"입니다.
* 오류율 = \`errors / requests\`, throttling 비율 = \`throttled / requests\`.
* 다시 만들기: \`node scripts/generate-lab-data.mjs\` (같은 seed, 같은 결과)
`;

function writeTo(directory, files) {
  mkdirSync(directory, { recursive: true });
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(directory, name), content);
  }
  writeFileSync(join(directory, 'README.md'), README);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const files = generateLabData();
  const targets = process.argv[2] ? [resolve(process.argv[2])] : [join(root, 'lab', 'data'), join(root, 'workspace', 'data'), join(root, 'reference', 'agent-governance', 'data')];
  for (const target of targets) {
    writeTo(target, files);
    console.log(`wrote ${Object.keys(files).length + 1} files to ${target}`);
  }
}

export { README as DATA_README };
