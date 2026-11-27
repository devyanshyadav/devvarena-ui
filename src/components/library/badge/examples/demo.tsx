import { Badge, type BadgeStatus } from '@/components/library/badge';

const workflow: BadgeStatus[] = ['neutral', 'info', 'progress', 'warning', 'success', 'error'];

export function BadgeDemo() {
  return (
    <div className="flex max-w-md flex-wrap items-center justify-center gap-3">
      {workflow.map((status) => (
        <Badge key={status} status={status} animated={status === 'progress'} />
      ))}
    </div>
  );
}
