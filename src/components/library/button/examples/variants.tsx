'use client';

import { Button } from '@/components/library/button';

function ButtonVariantsDemo() {
  return (
    <div className="flex max-w-md flex-wrap items-center justify-center gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="destructive-soft">Danger soft</Button>
      <Button variant="link">Read more</Button>
    </div>
  );
}

export { ButtonVariantsDemo };
