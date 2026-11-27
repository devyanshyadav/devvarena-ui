import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveRegistryDependencies } from '../src/lib/registry/registry-dependencies.mjs';

const localNames = new Set(['dv-icons', 'button', 'file-upload']);

test('custom registry dependencies use the requested origin, including a local test port', () => {
  assert.deepEqual(
    resolveRegistryDependencies(['button', 'dv-icons'], localNames, 'http://localhost:3017'),
    ['http://localhost:3017/api/r/button', 'http://localhost:3017/api/r/dv-icons'],
  );
  assert.deepEqual(
    resolveRegistryDependencies(['dv-icons'], localNames, 'https://ui.example.com'),
    ['https://ui.example.com/api/r/dv-icons'],
  );
});
test('upstream URLs and namespaces survive local name collisions', () => {
  const upstream = 'https://ui.shadcn.com/r/styles/base-nova/button.json';
  assert.deepEqual(
    resolveRegistryDependencies(
      [upstream, 'alert', '@other/button', 'button'],
      localNames,
      'https://ui.example.com',
    ),
    [upstream, 'alert', '@other/button', 'https://ui.example.com/api/r/button'],
  );
});
test('dependency resolution is optional and does not mutate manifest arrays', () => {
  assert.equal(
    resolveRegistryDependencies(undefined, localNames, 'https://ui.example.com'),
    undefined,
  );
  const input = Object.freeze(['dv-icons']);
  resolveRegistryDependencies(input, localNames, 'https://ui.example.com');
  assert.deepEqual(input, ['dv-icons']);
});
