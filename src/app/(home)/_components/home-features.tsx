import { Fragment } from 'react';
import { Badge } from '@/components/library/badge';
import { Separator } from '@/components/library/separator';

type HomeFeature = {
  id: string;
  title: string;
  badge: string;
  highlight?: boolean;
  description: string;
};

const features: HomeFeature[] = [
  {
    id: 'motion',
    title: 'Pure CSS Motion',
    badge: 'No Motion Lib',
    highlight: true,
    description:
      'No animation library required. Subtle transitions, sliding highlights, and adaptive mobile sheets are built with clean, lightweight CSS or already handled by UI SDK.',
  },
  {
    id: 'consistency',
    title: 'Consistent System',
    badge: 'Tokens & Docs',
    description:
      'Every component follows one unified scale for sizing, spacing, border radius, shadows, focus rings, and interactive states, dark mode, and consistent API docs.',
  },
  {
    id: 'ui-sdk',
    title: 'Beyond UI SDK',
    badge: '50+ Components',
    description:
      'Built on Vercel’s UI SDK for accessibility, keyboard navigation, and state—then extended with practical, real-world variants so you can ship production UI without rebuilding patterns from scratch.',
  },
  {
    id: 'visuals',
    title: 'Icons & Illustrations',
    badge: 'Visuals',
    description:
      'Consistent squircle icons and custom illustrations keep toolbars, empty states, and upload flows clean and cohesive out of the box.',
  },
  {
    id: 'themes',
    title: '100% shadcn Theme Compatible',
    badge: 'CSS Vars',
    description:
      'Uses standard shadcn/ui CSS variables and themes—proven live with the tweakcn switcher above. Install via CLI or copy the source straight into your repo.',
  },
  {
    id: 'agents',
    title: 'Agent-Operable UI',
    badge: 'UI SDK',
    highlight: true,
    description:
      'Every UI SDK component exposes live state and actions, so AI agents and automated tests can inspect and operate controls natively.',
  },
];

const featureRows = [features.slice(0, 3), features.slice(3, 6)];

function HomeFeatures() {
  return (
    <section aria-label="Featured capabilities" className="py-10 sm:py-14">
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        {featureRows.map((row, rowIndex) => (
          <Fragment key={row[0]?.id ?? rowIndex}>
            {rowIndex > 0 && <Separator />}
            <ul className="m-0 flex list-none flex-col p-0 lg:flex-row">
              {row.map((feature, index) => (
                <Fragment key={feature.id}>
                  {index > 0 && (
                    <li aria-hidden="true" className="flex shrink-0">
                      <Separator className="lg:hidden" />
                      <Separator orientation="vertical" className="hidden lg:block" />
                    </li>
                  )}
                  <li className="flex min-w-0 flex-1 flex-col gap-3 p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="m-0 font-serif text-lg font-medium tracking-tight text-foreground sm:text-xl">
                        {feature.title}
                      </h2>
                      <Badge size="xs" status={feature.highlight ? 'info' : 'neutral'} icon={null}>
                        {feature.badge}
                      </Badge>
                    </div>

                    <p className="m-0 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </li>
                </Fragment>
              ))}
            </ul>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export { HomeFeatures };
