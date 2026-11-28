import type { MetadataRoute } from 'next';
import { appName, siteDescription } from '@/lib/docs/shared';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: appName,
    short_name: appName,
    description: siteDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#171717',
    theme_color: '#171717',
    icons: [{ src: '/logo.png', sizes: 'any', type: 'image/png' }],
  };
}
