import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { BrandLogo } from '@/components/docs/brand-logo';
import {
  HeaderSearchTrigger,
  HeaderSearchTriggerCompact,
} from '@/components/docs/header-search-trigger';

export const githubUrl = 'https://github.com/devyanshyadav/devvarena-ui';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <BrandLogo /> },
    githubUrl,
    slots: {
      searchTrigger: {
        sm: HeaderSearchTriggerCompact,
        full: HeaderSearchTrigger,
      },
    },
    links: [
      { text: 'Docs', url: '/docs', active: 'url' },
      { text: 'Components', url: '/docs/components', active: 'nested-url' },
    ],
  };
}
