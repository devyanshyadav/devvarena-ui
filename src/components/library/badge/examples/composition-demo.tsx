import { Badge } from '@/components/library/badge';

export function BadgeCompositionDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge status="warning" render={<a href="https://github.com" />}>
        Open issue
      </Badge>
      <Badge status="neutral" className="[--badge-color:var(--primary)]">
        Custom tone
      </Badge>
      <Badge status="success" className="[--status-success:var(--primary)]">
        Branded success
      </Badge>
    </div>
  );
}
