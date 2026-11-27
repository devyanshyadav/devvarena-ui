import { Badge } from '@/components/library/badge';

export function BadgeAppearanceDemo() {
  const states = ['neutral', 'info', 'progress', 'warning', 'success', 'error'] as const;
  return (
    <div className="flex max-w-lg flex-col gap-6">
      {(['soft', 'outline', 'solid'] as const).map((variant) => (
        <div key={variant} className="space-y-2.5">
          <p className="m-0 text-xs font-medium capitalize text-muted-foreground">{variant}</p>
          <div className="flex flex-wrap gap-2">
            {states.map((status) => (
              <Badge
                key={status}
                status={status}
                variant={variant}
                animated={status === 'progress'}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
