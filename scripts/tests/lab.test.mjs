// Copyright (c) Microsoft Corporation.
// SPDX-License-Identifier: MIT
//
// Lab consistency: the shared requirement, the reference app, and the plugin starter stay in sync.
// Run: node --test scripts/tests/

import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadProfile, runChecks } from '../../plugins/team-web-standards/skills/team-check/scripts/rules.mjs';
import { DATA_FILES, DATA_README, generateLabData } from '../generate-lab-data.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const starter = join(root, 'plugins/team-web-standards/skills/team-starter/assets/starter');
const reference = join(root, 'reference/agent-control-tower');
const RENAMES = new Map([
  ['gitignore', '.gitignore'],
  ['nvmrc', '.nvmrc'],
  ['python-version', '.python-version'],
]);
// Files the Agent Control Tower feature is expected to change after scaffolding.
const FEATURE_EDITS = new Set(['README.md', 'backend/app/main.py', 'frontend/src/app/App.tsx', 'frontend/src/app/App.test.tsx']);

function files(directory) {
  return readdirSync(directory, { recursive: true })
    .map((entry) => String(entry))
    .filter((entry) => statSync(join(directory, entry)).isFile())
    .map((entry) => entry.split('\\').join('/'));
}

const read = (path) => readFileSync(path, 'utf8').replace(/\r\n/g, '\n');

describe('lab content', () => {
  it('uses the same requirement paragraph for Run A and Run B', () => {
    assert.equal(read(join(root, 'workspace/REQUIREMENT.md')), read(join(root, 'lab/REQUIREMENT.md')));
  });

  it('ships the generated CSV data unchanged to lab/, workspace/, and the reference app', () => {
    const generated = { ...generateLabData(), 'README.md': DATA_README };
    for (const name of [...DATA_FILES, 'README.md']) {
      const expected = generated[name].replace(/\r\n/g, '\n');
      for (const folder of ['lab/data', 'workspace/data', 'reference/agent-control-tower/data']) {
        assert.equal(read(join(root, folder, name)), expected, `${folder}/${name} is stale: run node scripts/generate-lab-data.mjs`);
      }
    }
  });

  it('keeps the reference app identical to the starter outside the feature edits', () => {
    for (const file of files(starter)) {
      const target = RENAMES.get(file) ?? file.replace(/^github\//, '.github/');
      if (FEATURE_EDITS.has(target)) {
        continue;
      }
      const expected = read(join(starter, file)).split('__APP_NAME__').join('Agent Control Tower').split('__PACKAGE_NAME__').join('agent-control-tower');
      assert.equal(read(join(reference, target)), expected, `${relative(root, join(reference, target))} drifted from the starter`);
    }
  });

  it('scores the reference app 12/12 in static mode', () => {
    const results = runChecks(reference, { runTests: false });
    const failed = results.filter((result) => !result.pass).map((result) => `${result.id}: ${result.detail}`);
    assert.deepEqual(failed, []);
  });

  it('records the current plugin version in the reference marker', () => {
    const marker = JSON.parse(read(join(reference, '.team/standard.json')));
    assert.equal(marker.version, loadProfile().version);
  });
});
