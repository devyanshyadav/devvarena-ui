import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/library/card';
import {
  DvCalendar,
  DvCheck,
  DvFileDocument,
  DvSend,
  DvUsers,
} from '@/components/library/dv-icons';
import {
  Timeline,
  TimelineBranch,
  TimelineBranchTrigger,
  TimelineConnector,
  TimelineContent,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/components/library/timeline';

export function TimelineHistoryDemo() {
  return (
    <Card aria-labelledby="history-timeline-title" className="max-w-xl">
      <CardHeader>
        <div>
          <CardTitle id="history-timeline-title" className="flex items-center gap-2">
            <DvCalendar aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />{' '}
            Release journal
          </CardTitle>
          <CardDescription>
            Related updates stay together, without crowding the feed.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Timeline aria-label="Release activity">
          <TimelineItem status="current">
            <TimelineConnector />
            <TimelineMarker>
              <DvCheck />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTitle>Version 2.4 is live</TimelineTitle>
              <TimelineTime dateTime="2026-11-01" className="mt-1 block">
                November 1, 2026
              </TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem variant="card">
            <TimelineConnector />
            <TimelineMarker>
              <DvSend />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTitle>Release notes sent to the team</TimelineTitle>
              <TimelineTime dateTime="2026-11-01T09:30:00Z" className="mt-1 block">
                Today, 9:30 AM UTC
              </TimelineTime>
              <p className="mt-2 text-sm text-muted-foreground">
                Everything you need for a smooth handoff, in one place.
              </p>
            </TimelineContent>
            <TimelineBranch>
              <TimelineBranchTrigger>
                <span className="group-open/timeline-branch:hidden">Show 2 related updates</span>
                <span className="hidden group-open/timeline-branch:inline">
                  Hide related updates
                </span>
              </TimelineBranchTrigger>
              <Timeline aria-label="Related release updates" className="pt-3">
                <TimelineItem>
                  <TimelineMarker>
                    <DvFileDocument />
                  </TimelineMarker>
                  <TimelineConnector />

                  <TimelineContent>
                    <h4 className="text-sm font-medium">Migration guide updated</h4>
                    <TimelineTime dateTime="2026-10-31T16:00:00Z">
                      Yesterday, 4:00 PM UTC
                    </TimelineTime>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Includes examples for existing projects.
                    </p>
                  </TimelineContent>
                </TimelineItem>
                <TimelineItem status="complete">
                  <TimelineMarker>
                    <DvCheck />
                  </TimelineMarker>
                  <TimelineContent>
                    <h4 className="text-sm font-medium">Accessibility review completed</h4>
                    <TimelineTime dateTime="2026-10-31T14:00:00Z">
                      Yesterday, 2:00 PM UTC
                    </TimelineTime>
                  </TimelineContent>
                </TimelineItem>
              </Timeline>
            </TimelineBranch>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker>
              <DvUsers />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTitle>Sam joined the release team</TimelineTitle>
              <TimelineTime dateTime="2026-10-30" className="mt-1 block">
                October 30, 2026
              </TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem variant="card" status="upcoming">
            <TimelineConnector />
            <TimelineMarker>
              <DvCalendar />
            </TimelineMarker>
            <TimelineContent>
              <TimelineTitle>Community walkthrough</TimelineTitle>
              <TimelineTime dateTime="2026-11-06T14:00:00Z" className="mt-1 block">
                November 6, 2:00 PM UTC
              </TimelineTime>
              <p className="mt-1 text-xs text-muted-foreground">
                Scheduled · Bring your questions and ideas.
              </p>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </CardContent>
    </Card>
  );
}
