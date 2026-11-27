import { getRegistryItem } from '@/lib/registry/registry';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: RouteContext<'/api/r/[name]'>) {
  const { name } = await params;
  const item = await getRegistryItem(name, new URL(request.url).origin);
  if (!item) return Response.json({ error: 'Component not found' }, { status: 404 });

  return Response.json(item);
}
