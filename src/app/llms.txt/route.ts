import { docsLlms } from '@/lib/docs/source';

export const revalidate = false;

const HEADER = [
  '> Agent tip: append `.md` to any `/docs/...` URL for clean Markdown with usage examples and companion component lists.',
  '',
].join('\n');

export async function GET() {
  const index = await docsLlms.index();
  const withMarkdownLinks = index.replace(/\((\/docs(?:\/[^)#\s]+)?)\)/g, (_, url: string) => {
    if (url.endsWith('.md')) return `(${url})`;
    return `(${url}.md)`;
  });
  return new Response(`${HEADER}\n${withMarkdownLinks}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
