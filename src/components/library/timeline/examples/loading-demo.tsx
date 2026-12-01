import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/library/card';
import { DvClock } from '@/components/library/dv-icons';
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineItem,
  TimelineMarker,
} from '@/components/library/timeline';

export function TimelineLoadingDemo() {
  return (
    <Card aria-labelledby="loading-activity-title" aria-busy="true" className="max-w-xl">
      <CardHeader>
        <div>
          <CardTitle id="loading-activity-title" className="flex items-center gap-2">
            <DvClock aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />{' '}
            Activity
          </CardTitle>
          <CardDescription>Loading the latest updates…</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Timeline aria-hidden="true" inert>
          {[0, 1, 2].map((row) => (
            <TimelineItem key={row}>
              <TimelineConnector />
              <TimelineMarker className="border-transparent bg-muted motion-safe:animate-pulse">
                <span />
              </TimelineMarker>
              <TimelineContent className="space-y-2">
                <div className="h-3 w-3/4 rounded bg-muted motion-safe:animate-pulse" />
                <div className="h-2.5 w-1/3 rounded bg-muted motion-safe:animate-pulse" />
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
    </Card>
  );
}
