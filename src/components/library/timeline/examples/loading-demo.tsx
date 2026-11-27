import { ClockIcon } from '@/components/library/soft-icons';
import {
  Timeline,
  TimelineBody,
  TimelineConnector,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineSurface,
  TimelineSurfaceDescription,
  TimelineSurfaceTitle,
} from '@/components/library/timeline';

export function TimelineLoadingDemo() {
  return (
    <TimelineSurface aria-labelledby="loading-activity-title" aria-busy="true" className="max-w-xl">
      <TimelineHeader>
        <div>
          <TimelineSurfaceTitle id="loading-activity-title">
            <ClockIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />{' '}
            Activity
          </TimelineSurfaceTitle>
          <TimelineSurfaceDescription>Loading the latest updates…</TimelineSurfaceDescription>
        </div>
      </TimelineHeader>
      <TimelineBody>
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
      </TimelineBody>
    </TimelineSurface>
  );
}
