import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { BrandLogo } from '@/components/docs/brand-logo';
import { HeaderSearchTrigger } from '@/components/docs/header-search-trigger';

export const githubUrl = 'https://github.com/devyanshyadav/component-lib';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <BrandLogo /> },
    githubUrl,
    searchToggle: {
      components: {
        sm: <HeaderSearchTrigger compact />,
        lg: <HeaderSearchTrigger />,
      },
    },
    links: [
      { text: 'Docs', url: '/docs', active: 'url' },
      { text: 'Components', url: '/docs/components', active: 'nested-url' },
    ],
  };
}
