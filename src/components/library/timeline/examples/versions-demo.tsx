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
  TimelineTime,
  TimelineTitle,
} from '@/components/library/timeline';

export function TimelineVersionsDemo() {
  const changes = [
    {
      id: 'release-6',
      version: 'v6.0',
      title: 'Added two new lessons',
      author: 'Alex Morgan',
      date: '2026-11-01T10:00:00Z',
      time: 'November 1, 10:00 AM UTC',
    },
    {
      id: 'release-5',
      version: 'v5.0',
      title: 'New lesson images, quizzes, and a refreshed course survey',
      author: 'Sam Rivera',
      date: '2026-10-31T16:00:00Z',
      time: 'October 31, 4:00 PM UTC',
    },
    {
      id: 'release-4',
      version: 'v4.0',
      title: 'Updated the illustrations in lesson two',
      author: 'Jordan Lee',
      date: '2026-10-30T14:00:00Z',
      time: 'October 30, 2:00 PM UTC',
    },
    {
      id: 'quiz-update',
      title: 'Refined quiz questions and answer explanations',
      author: 'Casey Chen',
      date: '2026-10-29T11:00:00Z',
      time: 'October 29, 11:00 AM UTC',
    },
    {
      id: 'lesson-update',
      title: 'Improved the lesson ten walkthrough',
      author: 'Casey Chen',
      date: '2026-10-28T09:00:00Z',
      time: 'October 28, 9:00 AM UTC',
    },
    {
      id: 'release-3',
      version: 'v3.0',
      title: 'Updated the introduction examples',
      author: 'Alex Morgan',
      date: '2026-10-26T15:00:00Z',
      time: 'October 26, 3:00 PM UTC',
    },
  ];

  return (
    <TimelineSurface aria-labelledby="version-history-title" className="max-w-xl">
      <TimelineHeader>
        <div>
          <TimelineSurfaceTitle id="version-history-title">
            <ClockIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
            Version history
          </TimelineSurfaceTitle>
          <TimelineSurfaceDescription>
            The milestones and small improvements along the way.
          </TimelineSurfaceDescription>
        </div>
      </TimelineHeader>
      <TimelineBody>
        <Timeline aria-label="Course version history">
          {changes.map((change, index) => (
            <TimelineItem key={change.id} status={index === 0 ? 'current' : undefined}>
              <TimelineConnector />
              <TimelineMarker
                variant="plain"
                className={
                  change.version
                    ? 'mt-1 h-6 w-max  min-w-8 rounded-md bg-muted px-2 text-xs font-medium text-muted-foreground [[data-state=current]>&]:bg-primary [[data-state=current]>&]:text-primary-foreground'
                    : undefined
                }
              >
                {change.version}
              </TimelineMarker>
              <TimelineContent className="px-2">
                {change.version && (
                  <span className="sr-only">
                    Version {change.version.slice(1)}. {index === 0 ? 'Latest release.' : ''}
                  </span>
                )}
                <TimelineTitle>{change.title}</TimelineTitle>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-xs leading-relaxed text-muted-foreground">
                  <span>{change.author}</span>
                  <span aria-hidden="true">·</span>
                  <TimelineTime dateTime={change.date}>{change.time}</TimelineTime>
                </div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </TimelineBody>
    </TimelineSurface>
  );
}
