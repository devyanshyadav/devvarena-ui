import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Devvarena UI';
export const siteTitle = `${appName} — Tactile React UI. Your theme. Agent-ready.`;
export const siteDescription =
  'Open-source, shadcn-compatible React components built on Vercel’s UI SDK with pure CSS motion, adaptive mobile sheets, and live agent inspection.';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

const getContentUrl = createGetUrl(docsContentRoute);
const getImageUrl = createGetUrl(docsImageRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];
  return { segments, url: getContentUrl(segments, page.locale) };
}

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];
  return { segments, url: getImageUrl(segments, page.locale) };
}
