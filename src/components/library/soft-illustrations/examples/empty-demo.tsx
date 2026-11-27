import { useId } from 'react';
import { Button } from '@/components/library/button';
import { EmptyInboxIllustration } from '@/components/library/soft-illustrations';

export function SoftIllustrationsEmptyDemo() {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className="flex w-full max-w-sm flex-col items-center rounded-xl border border-border bg-card px-6 py-8 text-center"
    >
      <EmptyInboxIllustration className="mb-3 w-44" />
      <h3 id={titleId} className="text-sm font-semibold">
        You're all caught up
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        New notifications will appear here.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-5"
        render={<a href="/docs/components/notification-inbox" />}
      >
        View inbox component
      </Button>
    </section>
  );
}
