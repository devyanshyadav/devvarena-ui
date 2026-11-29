import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getRegistryCatalog, siteUrl } from '@/lib/registry/registry';

type DocsPage = {
  slugs: string[];
  url: string;
  data: {
    title: string;
    description?: string;
    getText: (format: 'processed') => Promise<string>;
  };
};

async function getPageActions(page: DocsPage) {
  const markdown = await page.data.getText('processed');
  const purpose = markdown.search(/^## Purpose\b/m);
  const info = (purpose < 0 ? markdown : markdown.slice(purpose))
    .replace(/<\/div>\s*<\/ExamplePreview>\s*$/, '')
    .trim();
  const sections = info.split(/\n(?=## )/);
  const item = getRegistryCatalog().items.find(({ name }) => name === page.slugs.at(-1));
  if (item) {
    const url = new URL(`/api/r/${item.name}`, siteUrl);
    sections.splice(1, 0, `## Installation\n\n\`\`\`bash\nnpx shadcn@latest add ${url}\n\`\`\``);
  }

  const sourcePath = path.join('content/docs', `${page.slugs.join('/') || 'index'}.mdx`);
  const raw = await readFile(sourcePath, 'utf8').catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return '';
    throw error;
  });
  const files = new Set(
    Array.from(
      raw.matchAll(/file="(src\/components\/library\/[a-z0-9/-]+\.tsx)"/g),
      ([, file]) => file,
    ),
  );
  const examples = await Promise.all(
    Array.from(files, async (file) => {
      const code = await readFile(file, 'utf8');
      return `## Example: ${path.basename(file, '.tsx')}\n\n\`\`\`tsx\n${code}\n\`\`\``;
    }),
  );

  return {
    pageMarkdown: [`# ${page.data.title}`, page.data.description, ...sections, ...examples]
      .filter(Boolean)
      .join('\n\n'),
    agentPrompt: `Read the complete documentation for ${page.data.title} at ${new URL(page.url, siteUrl)}. Review its examples, installation instructions, and coding-agent guidance before helping me use it.`,
  };
}

export { getPageActions };
