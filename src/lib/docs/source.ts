import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { applyMdxPreset } from 'fumadocs-mdx/config';
import { defineDocs } from 'fumadocs-mdx/macro';
import { listComponentExamples } from './example-source.mjs';
import { docsRoute } from './shared';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: true,
    mdxOptions: applyMdxPreset({
      rehypeCodeOptions: {
        themes: { light: 'github-light', dark: 'github-dark' },
      },
    }),
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

const EXAMPLE_SECTIONS = new Set(['components', 'blocks', 'charts', 'templates']);

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const base = `# ${page.data.title} (${page.url})\n\n${await page.data.getText('processed')}`;
    const [section, slug] = page.slugs;
    if (!section || !slug || !EXAMPLE_SECTIONS.has(section)) return base;

    const { examples, companions } = await listComponentExamples(slug);
    if (examples.length === 0) return base;

    const lines = [
      base,
      '',
      '## Usage Examples',
      '',
      `- Installed import path: \`@/components/devvarena-ui/${slug}\``,
      ...(companions.length > 0
        ? [`- Examples also use: ${companions.map((dep) => `\`${dep}\``).join(', ')}`]
        : []),
      '',
      ...examples.flatMap((example) => [
        `### ${example.id}`,
        '',
        '```tsx',
        example.code,
        '```',
        '',
      ]),
    ];

    return lines.join('\n').trim();
  },
});
