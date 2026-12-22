import { readdir, readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { extractCodeRegion } from 'fumadocs-core/mdx-plugins/remark-include';

function isExampleSourcePath(relative) {
  return (
    (relative.includes('/examples/') && relative.startsWith('src/components/library/')) ||
    relative.startsWith('src/components/library/recipes/')
  );
}

/** Rewrites internal library & preview-only imports so snippets match CLI-installed consumer paths. */
export function formatExampleForConsumer(source) {
  let output = source.replaceAll('@/components/library/', '@/components/devvarena-ui/');

  if (output.includes('@/components/preview/example-size-picker')) {
    output = output
      .replace(
        /^import\s+\{\s*ExampleSizeLayout\s*\}\s+from\s+['"]@\/components\/preview\/example-size-picker['"];?\r?\n?/m,
        '// Preview-only size picker omitted; bind `size` to your own state or control.\n',
      )
      .replace(/const\s+\[size,\s*setSize\]\s*=\s*useState/g, 'const [size] = useState')
      .replace(/<ExampleSizeLayout\b[^>]*>/g, '<div className="flex flex-wrap items-center gap-3">')
      .replace(/<\/ExampleSizeLayout>/g, '</div>');
  }

  return output.trim();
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
  if (!region) return formatExampleForConsumer(source);
  const snippet = extractCodeRegion(source, region);
  if (snippet === undefined) throw new Error(`Missing example region "${region}" in ${file}`);
  const imports = extractCodeRegion(source, 'imports');
  return formatExampleForConsumer([imports, snippet].filter(Boolean).join('\n\n'));
}

/** Collects all consumer-ready example snippets and companion component slugs for a library item. */
export async function listComponentExamples(name, root = process.cwd()) {
  if (!/^[a-z0-9-]+$/.test(name)) return { examples: [], companions: [] };
  const dir = path.join(root, 'src/components/library', name, 'examples');
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return { examples: [], companions: [] };
  }

  const tsxFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.tsx'))
    .map((entry) => entry.name)
    .sort((a, b) => (a === 'demo.tsx' ? -1 : b === 'demo.tsx' ? 1 : a.localeCompare(b)));

  const companionSet = new Set();
  const examples = [];

  for (const filename of tsxFiles) {
    const file = `src/components/library/${name}/examples/${filename}`;
    const code = await readExampleSource({ file }, root);
    for (const match of code.matchAll(/@\/components\/devvarena-ui\/([a-z0-9-]+)/g)) {
      const dep = match[1];
      if (dep && dep !== name) companionSet.add(dep);
    }
    examples.push({
      id: filename.replace(/\.tsx$/, ''),
      file,
      code,
    });
  }

  return {
    examples,
    companions: [...companionSet].sort(),
  };
}
