import { getRegistryCatalog } from '@/lib/registry/registry';

export function GET(request: Request) {
  return Response.json(getRegistryCatalog(new URL(request.url).origin));
}
