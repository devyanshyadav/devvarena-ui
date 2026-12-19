import { getRegistryItem } from '@/lib/registry/registry';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
};

export async function GET(request: Request, { params }: RouteContext<'/api/r/[name]'>) {
  const { name } = await params;
  const item = await getRegistryItem(name, new URL(request.url).origin);
  if (!item) return Response.json({ error: 'Component not found' }, { status: 404 });

  return Response.json(item, { headers: CACHE_HEADERS });
}
