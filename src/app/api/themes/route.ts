import { parseThemeCatalog } from '@/lib/theme/site-themes';

export async function GET() {
  try {
    const response = await fetch('https://tweakcn.com/r/registry.json', {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('Theme service unavailable.');
    const body = await response.text();
    if (body.length > 2_000_000) throw new Error('Unexpected theme catalog size.');
    const themes = parseThemeCatalog(JSON.parse(body));
    if (!themes.length) throw new Error('No valid themes returned.');
    return Response.json(
      { themes },
      { headers: { 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' } },
    );
  } catch {
    return Response.json(
      { error: 'Themes could not be loaded. Please try again.' },
      { status: 502 },
    );
  }
}
