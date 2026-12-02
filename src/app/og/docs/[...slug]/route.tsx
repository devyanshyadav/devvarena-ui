import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { generateOGImage } from 'fumadocs-ui/og';
import { notFound } from 'next/navigation';
import { getComponentIcon } from '@/lib/docs/component-icons';
import { appName, getPageImageUrl } from '@/lib/docs/shared';
import { source } from '@/lib/docs/source';

export const revalidate = false;

const logoDataUrl = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public/logo.png')).toString('base64')}`;

export async function GET(_req: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const pageSlug = slug.slice(0, -1);
  const page = source.getPage(pageSlug);
  if (!page) notFound();

  const iconKey = pageSlug[0] === 'components' ? pageSlug[1] : undefined;
  const ComponentIcon = iconKey ? getComponentIcon(iconKey) : undefined;

  return generateOGImage({
    title: ComponentIcon ? (
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <ComponentIcon width={52} height={52} strokeWidth={1.75} />
        <span>{page.data.title}</span>
      </div>
    ) : (
      page.data.title
    ),
    description: page.data.description,
    site: appName,
    icon: (
      // biome-ignore lint/performance/noImgElement: Satori OG image renderer requires native <img>
      <img src={logoDataUrl} alt="" width={32} height={32} style={{ objectFit: 'contain' }} />
    ),
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    lang: page.locale,
    slug: getPageImageUrl(page).segments,
  }));
}
