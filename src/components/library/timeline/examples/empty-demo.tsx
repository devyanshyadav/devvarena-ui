import { ClockIcon } from '@/components/library/soft-icons';
import { EmptyInboxIllustration } from '@/components/library/soft-illustrations';
import {
  TimelineBody,
  TimelineHeader,
  TimelineSurface,
  TimelineSurfaceDescription,
  TimelineSurfaceTitle,
} from '@/components/library/timeline';

export function TimelineEmptyDemo() {
  return (
    <TimelineSurface aria-labelledby="empty-activity-title" className="max-w-xl">
      <TimelineHeader>
        <div>
          <TimelineSurfaceTitle id="empty-activity-title">
            <ClockIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />{' '}
            Workspace activity
          </TimelineSurfaceTitle>
          <TimelineSurfaceDescription>Your team's story starts here.</TimelineSurfaceDescription>
        </div>
      </TimelineHeader>
      <TimelineBody>
        <div className="flex flex-col items-center gap-4 py-6 text-center">
          <EmptyInboxIllustration className="w-36" />
          <div>
            <h3 className="text-sm font-medium">Nothing to catch up on</h3>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
              New comments, shared files, and project updates will appear here.
            </p>
          </div>
        </div>
      </TimelineBody>
    </TimelineSurface>
  );
}
