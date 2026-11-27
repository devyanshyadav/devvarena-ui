import { readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { extractCodeRegion } from 'fumadocs-core/mdx-plugins/remark-include';

function isExampleSourcePath(relative) {
  return (
    (relative.includes('/examples/') && relative.startsWith('src/components/library/')) ||
    relative.startsWith('src/components/library/recipes/')
  );
}

// Only co-located library example files may be exposed as snippets.
export async function readExampleSource({ file, region }, root = process.cwd()) {
  const rootPath = await realpath(root);
  const sourcePath = await realpath(path.resolve(rootPath, file));
  const relative = path.relative(rootPath, sourcePath).split(path.sep).join('/');
  if (!relative.endsWith('.tsx') || !isExampleSourcePath(relative)) {
    throw new Error(
      `Example source must be a TSX file under src/components/library/<name>/examples/ or src/components/library/recipes/: ${file}`,
    );
  }
  const libraryRoot = await realpath(path.join(root, 'src/components/library'));
  if (!sourcePath.startsWith(libraryRoot + path.sep)) {
    throw new Error(`Example source must stay inside src/components/library: ${file}`);
  }
  const source = await readFile(sourcePath, 'utf8');
  if (!region) return source.trim();
  const snippet = extractCodeRegion(source, region);
  if (snippet === undefined) throw new Error(`Missing example region "${region}" in ${file}`);
  const imports = extractCodeRegion(source, 'imports');
  return [imports, snippet].filter(Boolean).join('\n\n').trim();
}
