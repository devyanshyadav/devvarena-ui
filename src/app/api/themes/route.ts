import { parseThemeCatalog, type SiteTheme } from '@/lib/theme/site-themes';
import cachedThemes from '@/lib/theme/tweakcn-themes.json';

const CACHE_HEADERS = { 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' };

export async function GET() {
  try {
    const response = await fetch('https://tweakcn.com/r/registry.json', {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error('Theme service unavailable.');
    const body = await response.text();
    if (body.length > 2_000_000) throw new Error('Unexpected theme catalog size.');
    const themes = parseThemeCatalog(JSON.parse(body));
    if (!themes.length) throw new Error('No valid themes returned.');
    return Response.json({ themes }, { headers: CACHE_HEADERS });
  } catch {
    return Response.json({ themes: cachedThemes as SiteTheme[] }, { headers: CACHE_HEADERS });
  }
}
