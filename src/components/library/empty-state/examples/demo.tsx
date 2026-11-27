import { Button } from '@/components/library/button';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from '@/components/library/empty-state';
import { PlusIcon } from '@/components/library/soft-icons';
import { EmptyWorkspaceIllustration } from '@/components/library/soft-illustrations';

export function EmptyStateDemo() {
  return (
    <EmptyState className="max-w-xl border border-border bg-card text-card-foreground">
      <EmptyStateHeader>
        <EmptyStateMedia>
          <EmptyWorkspaceIllustration />
        </EmptyStateMedia>
        <EmptyStateTitle>A little space for your next idea</EmptyStateTitle>
        <EmptyStateDescription>
          Start a workspace to bring your projects, files, and teammates together.
        </EmptyStateDescription>
      </EmptyStateHeader>
      <EmptyStateContent>
        <EmptyStateActions>
          <Button render={<a href="/docs/components/team-access" />}>
            <PlusIcon aria-hidden="true" /> Explore team access
          </Button>
          <Button variant="outline" render={<a href="/docs/components/file-upload" />}>
            Explore file upload
          </Button>
        </EmptyStateActions>
      </EmptyStateContent>
    </EmptyState>
  );
}
