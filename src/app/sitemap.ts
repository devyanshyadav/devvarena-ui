import type { MetadataRoute } from 'next';
import { source } from '@/lib/docs/source';
import { siteUrl } from '@/lib/registry/registry';

export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteUrl).toString();
  return [{ url: url('/') }, ...source.getPages().map((page) => ({ url: url(page.url) }))];
}
