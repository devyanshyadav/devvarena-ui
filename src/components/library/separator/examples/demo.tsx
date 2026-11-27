'use client';

import { Separator } from '@/components/library/separator';

function SeparatorDemo() {
  return (
    <section className="w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground md:p-6">
      <div className="space-y-1">
        <h3 className="m-0 text-sm font-semibold">A little breathing room</h3>
        <p className="m-0 text-xs leading-relaxed text-muted-foreground">
          A quiet boundary between related sections.
        </p>
      </div>
      <Separator decorative={false} className="my-5" />
      <div className="flex items-center gap-4 text-sm">
        <span>Overview</span>
        <Separator orientation="vertical" className="self-stretch" />
        <span className="text-muted-foreground">Activity</span>
        <Separator orientation="vertical" />
        <span className="text-muted-foreground">Settings</span>
      </div>
    </section>
  );
}

export { SeparatorDemo };
