import { isMarkdownPreferred, rewritePath } from 'fumadocs-core/negotiation';
import { type NextRequest, NextResponse } from 'next/server';
import { docsContentRoute, docsRoute } from '@/lib/docs/shared';

const { rewrite: rewriteDocs } = rewritePath(
  `${docsRoute}{/*path}`,
  `${docsContentRoute}{/*path}/content.md`,
);
const { rewrite: rewriteSuffix } = rewritePath(
  `${docsRoute}{/*path}.md`,
  `${docsContentRoute}{/*path}/content.md`,
);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const suffixTarget = rewriteSuffix(pathname);
  if (suffixTarget) {
    return NextResponse.rewrite(new URL(suffixTarget, request.nextUrl));
  }

  if (isMarkdownPreferred(request)) {
    const acceptTarget = rewriteDocs(pathname);
    if (acceptTarget) {
      return NextResponse.rewrite(new URL(acceptTarget, request.nextUrl), {
        headers: { Vary: 'Accept' },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/docs/:path*'],
};
