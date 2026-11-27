import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compactRegistryItem } from '../src/lib/registry/registry-format.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

const name = process.argv[2];
if (!name) {
  console.error('Usage: bun run registry:preview <item-name>');
  process.exitCode = 1;
} else {
  const registry = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8'));
  const item = registry.items?.find((entry) => entry.name === name);
  if (!item) {
    console.error(`Unknown registry item: ${name}`);
    process.exitCode = 1;
  } else {
    console.log(`${JSON.stringify(compactRegistryItem(item), null, 2)}\n`);
  }
}
