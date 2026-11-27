import Link from 'next/link';
import { buttonVariants } from '@/components/library/button';
import { ArrowUpRightIcon } from '@/components/library/soft-icons';

function HomeCta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="flex flex-col bg-linear-to-r from-transparent via-muted/30 to-transparent rounded-xl p-5 items-start justify-between gap-6 py-12 sm:flex-row sm:items-center sm:py-16"
    >
      <div>
        <h2
          id="cta-heading"
          className="font-serif text-balance text-2xl font-medium tracking-tight sm:text-3xl"
        >
          Ready to make it yours?
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Explore 50+ components or copy your first primitive in seconds.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/docs/components" className={buttonVariants({ size: 'md' })}>
          Browse components <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
        </Link>
        <Link
          href="/docs/getting-started"
          className={buttonVariants({ size: 'md', variant: 'secondary' })}
        >
          Get started
        </Link>
      </div>
    </section>
  );
}

export { HomeCta };
