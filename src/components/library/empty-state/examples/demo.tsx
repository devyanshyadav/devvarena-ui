import { Button } from '@/components/library/button';
import { DvPlus } from '@/components/library/dv-icons';
import { DvCanvasGrid } from '@/components/library/dv-illustrations';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from '@/components/library/empty-state';

export function EmptyStateDemo() {
  return (
    <EmptyState className="max-w-xl border border-border bg-card text-card-foreground">
      <EmptyStateHeader>
        <EmptyStateMedia>
          <DvCanvasGrid />
        </EmptyStateMedia>
        <EmptyStateTitle>A little space for your next idea</EmptyStateTitle>
        <EmptyStateDescription>
          Start a workspace to bring your projects, files, and teammates together.
        </EmptyStateDescription>
      </EmptyStateHeader>
      <EmptyStateContent>
        <EmptyStateActions>
          <Button render={<a href="/docs/components/team-access" />}>
            <DvPlus aria-hidden="true" /> Explore team access
          </Button>
          <Button variant="outline" render={<a href="/docs/components/file-upload" />}>
            Explore file upload
          </Button>
        </EmptyStateActions>
      </EmptyStateContent>
    </EmptyState>
  );
}
