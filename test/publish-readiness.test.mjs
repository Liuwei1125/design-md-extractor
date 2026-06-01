#!/usr/bin/env node
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const testDir = dirname(fileURLToPath(import.meta.url));
const skillDir = resolve(testDir, '..');
const scriptPath = resolve(skillDir, 'scripts', 'extract-design.mjs');
const scriptSource = readFileSync(scriptPath, 'utf8');
const publishConfig = JSON.parse(readFileSync(resolve(skillDir, 'publish.config.json'), 'utf8'));
const require = createRequire(import.meta.url);

assert.ok(existsSync(resolve(skillDir, 'lib', 'design-extractor-core', 'index.js')), 'bundled core index.js should exist');
assert.ok(
  existsSync(resolve(skillDir, 'lib', 'design-extractor-core', 'browser-sampler.js')),
  'bundled core browser-sampler.js should exist',
);
assert.ok(!scriptSource.includes("packages', 'design-extractor-core"), 'script should not depend on sibling packages path');
assert.ok(scriptSource.includes("lib', 'design-extractor-core"), 'script should load bundled core from skill lib');
assert.ok(scriptSource.includes('findBrowserExecutable'), 'script should provide browser executable auto-discovery');
assert.deepEqual(
  publishConfig.package?.include,
  [
    'SKILL.md',
    'README.md',
    'README.zh-CN.md',
    'package.json',
    'pnpm-lock.yaml',
    'agents',
    'scripts',
    'references',
    'fixtures',
    'lib',
  ],
  'publish package should include every runtime root, especially bundled lib',
);
assert.equal(typeof require(resolve(skillDir, 'lib', 'design-extractor-core', 'index.js')).buildDesignSnapshot, 'function');
assert.equal(
  typeof require(resolve(skillDir, 'lib', 'design-extractor-core', 'browser-sampler.js')).getBrowserSamplerSource,
  'function',
);

console.log(JSON.stringify({ ok: true, checked: 'publish-readiness' }, null, 2));
