import Link from 'next/link';
import { BrandLogo } from '@/components/docs/brand-logo';
import { appName } from '@/lib/docs/shared';

const footerLinks = [
  { label: 'Docs', href: '/docs' },
  { label: 'Components', href: '/docs/components' },
];

function HomeFooter() {
  return (
    <footer className="grid grid-cols-1 items-center gap-4 pt-8 text-xs text-muted-foreground sm:grid-cols-3">
      <div className="flex items-center">
        <BrandLogo size="sm" />
      </div>
      <p className="m-0 sm:text-center">
        © {new Date().getFullYear()} {appName}. All rights reserved.
      </p>
      <nav
        aria-label="Footer"
        className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:justify-end"
      >
        {footerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="transition-colors hover:text-foreground"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}

export { HomeFooter };
