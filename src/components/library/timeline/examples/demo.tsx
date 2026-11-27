import { Badge } from '@/components/library/badge';
import {
  BoltIcon,
  CheckIcon,
  ClockIcon,
  FileDocumentIcon,
  UsersIcon,
} from '@/components/library/soft-icons';
import {
  Timeline,
  TimelineBody,
  TimelineConnector,
  TimelineContent,
  TimelineFooter,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineSurface,
  TimelineSurfaceDescription,
  TimelineSurfaceTitle,
  TimelineTime,
  TimelineTitle,
} from '@/components/library/timeline';

export function TimelineDemo() {
  return (
    <TimelineSurface aria-labelledby="project-activity-title" className="max-w-xl">
      <TimelineHeader>
        <div>
          <TimelineSurfaceTitle id="project-activity-title">
            <ClockIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />{' '}
            Project activity
          </TimelineSurfaceTitle>
          <TimelineSurfaceDescription>
            A little momentum, one update at a time.
          </TimelineSurfaceDescription>
        </div>
      </TimelineHeader>
      <TimelineBody>
        <Timeline connectorStyle="dashed" aria-label="Recent project updates">
          <TimelineItem status="current">
            <TimelineConnector />
            <TimelineMarker>
              <BoltIcon />
            </TimelineMarker>
            <TimelineContent>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <TimelineTitle>Alex moved the project to</TimelineTitle>
                <Badge status="success" size="sm">
                  Ready to ship
                </Badge>
              </div>
              <TimelineTime dateTime="2026-11-01T10:40:00Z">Today, 10:40 AM UTC</TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem variant="card" status="complete">
            <TimelineConnector />
            <TimelineMarker>
              <FileDocumentIcon />
            </TimelineMarker>
            <TimelineContent>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <TimelineTitle>Design handoff is ready</TimelineTitle>
                <TimelineTime dateTime="2026-11-01T09:30:00Z" className="mt-1 block">
                  Today, 9:30 AM UTC
                </TimelineTime>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Updated flows, interaction notes, and assets are in the shared workspace.
              </p>
              <a
                href="https://example.com/handoff"
                className="mt-3 inline-flex min-h-9 items-center rounded-md text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                Open handoff notes
              </a>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem status="complete">
            <TimelineConnector />
            <TimelineMarker>
              <CheckIcon />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTitle>Sam approved the final review</TimelineTitle>
              <TimelineTime dateTime="2026-10-31T15:00:00Z" className="mt-1 block">
                Yesterday, 3:00 PM UTC
              </TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker>
              <UsersIcon />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTitle>Jordan joined the workspace</TimelineTitle>
              <TimelineTime dateTime="2026-10-30T11:15:00Z" className="mt-1 block">
                October 30, 11:15 AM UTC
              </TimelineTime>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </TimelineBody>
      <TimelineFooter className="bg-muted/40">
        <span>4 recent updates</span>
        <span>All times in UTC</span>
      </TimelineFooter>
    </TimelineSurface>
  );
}
