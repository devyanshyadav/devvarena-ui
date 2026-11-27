import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  FileDocumentIcon,
} from '@/components/library/soft-icons';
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
  TimelineTime,
} from '@/components/library/timeline';

export function TimelineVariantsDemo() {
  return (
    <TimelineSurface aria-labelledby="timeline-variants-title" className="max-w-xl">
      <TimelineHeader>
        <div>
          <TimelineSurfaceTitle id="timeline-variants-title">
            <ClockIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" /> A
            quieter rhythm
          </TimelineSurfaceTitle>
          <TimelineSurfaceDescription>
            Choose a rail and marker treatment to suit the information.
          </TimelineSurfaceDescription>
        </div>
      </TimelineHeader>
      <TimelineBody className="space-y-6">
        <section aria-labelledby="timeline-variants-soft">
          <h3
            id="timeline-variants-soft"
            className="mb-4 text-xs font-medium text-muted-foreground"
          >
            Soft markers · Solid rail
          </h3>
          <Timeline aria-label="Completed work">
            <TimelineItem status="complete">
              <TimelineConnector />
              <TimelineMarker>
                <CheckIcon />
              </TimelineMarker>
              <TimelineContent>
                Review completed
                <TimelineTime dateTime="2026-11-01T09:00:00Z" className="mt-1 block">
                  Today, 9:00 AM UTC
                </TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineMarker>
                <FileDocumentIcon />
              </TimelineMarker>
              <TimelineContent>Draft shared with the team</TimelineContent>
            </TimelineItem>
          </Timeline>
        </section>
        <section aria-labelledby="timeline-variants-outline">
          <h3
            id="timeline-variants-outline"
            className="mb-4 text-xs font-medium text-muted-foreground"
          >
            Outline markers · Dashed and solid rails
          </h3>
          <Timeline connectorStyle="dashed" aria-label="Planned milestones">
            <TimelineItem status="current">
              <TimelineConnector />
              <TimelineMarker variant="outline">
                <CalendarIcon />
              </TimelineMarker>
              <TimelineContent>
                Next: team walkthrough
                <TimelineTime dateTime="2026-11-06" className="mt-1 block">
                  Scheduled for November 6
                </TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem status="upcoming">
              <TimelineConnector style={{ borderStyle: 'solid' }} />
              <TimelineMarker variant="outline">
                <CheckIcon />
              </TimelineMarker>
              <TimelineContent>Planned: release sign-off</TimelineContent>
            </TimelineItem>
            <TimelineItem status="upcoming">
              <TimelineMarker variant="outline">
                <CheckIcon />
              </TimelineMarker>
              <TimelineContent>Planned: publish the release</TimelineContent>
            </TimelineItem>
          </Timeline>
        </section>
        <section aria-labelledby="timeline-variants-plain">
          <h3
            id="timeline-variants-plain"
            className="mb-4 text-xs font-medium text-muted-foreground"
          >
            Plain markers · Solid rail
          </h3>
          <Timeline aria-label="Audit log">
            <TimelineItem status="complete">
              <TimelineConnector />
              <TimelineMarker variant="plain">
                <CheckIcon />
              </TimelineMarker>
              <TimelineContent>Access permissions updated</TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineMarker variant="plain">
                <FileDocumentIcon />
              </TimelineMarker>
              <TimelineContent>Workspace settings exported</TimelineContent>
            </TimelineItem>
          </Timeline>
        </section>
      </TimelineBody>
    </TimelineSurface>
  );
}
