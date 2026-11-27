import { docsLlms } from '@/lib/docs/source';

export const revalidate = false;

export async function GET() {
  return new Response(await docsLlms.index());
}
