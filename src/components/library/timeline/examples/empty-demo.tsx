import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/library/card';
import { DvClock } from '@/components/library/dv-icons';
import { DvTray } from '@/components/library/dv-illustrations';

export function TimelineEmptyDemo() {
  return (
    <Card aria-labelledby="empty-activity-title" className="max-w-xl">
      <CardHeader>
        <div>
          <CardTitle id="empty-activity-title" className="flex items-center gap-2">
            <DvClock aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />{' '}
            Workspace activity
          </CardTitle>
          <CardDescription>Your team's story starts here.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-4 py-6 text-center">
          <DvTray className="w-36" />
          <div>
            <h3 className="text-sm font-medium">Nothing to catch up on</h3>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
              New comments, shared files, and project updates will appear here.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
