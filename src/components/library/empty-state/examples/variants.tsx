'use client';

import { Button } from '@/components/library/button';
import { DvInbox } from '@/components/library/dv-icons';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from '@/components/library/empty-state';

export function EmptyStateVariantsDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-4 md:grid-cols-2">
      <EmptyState variant="plain" size="sm">
        <EmptyStateHeader>
          <EmptyStateMedia variant="icon">
            <DvInbox aria-hidden="true" />
          </EmptyStateMedia>
          <EmptyStateTitle>Plain surface</EmptyStateTitle>
          <EmptyStateDescription>
            Transparent root for embedding inside cards, tabs, or drawers.
          </EmptyStateDescription>
        </EmptyStateHeader>
      </EmptyState>

      <EmptyState variant="card" size="sm">
        <EmptyStateHeader>
          <EmptyStateMedia variant="icon">
            <DvInbox aria-hidden="true" />
          </EmptyStateMedia>
          <EmptyStateTitle>Card surface</EmptyStateTitle>
          <EmptyStateDescription>
            Standalone bordered card with shadow for page-level empty states.
          </EmptyStateDescription>
        </EmptyStateHeader>
        <EmptyStateActions>
          <Button variant="secondary" size="sm">
            Refresh
          </Button>
        </EmptyStateActions>
      </EmptyState>
    </div>
  );
}
