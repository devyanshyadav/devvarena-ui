'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { CheckIcon, ClockIcon, RotateLeftIcon } from '@/components/library/soft-icons';
import { ErrorIllustration } from '@/components/library/soft-illustrations';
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

export function TimelineRetryDemo() {
  const [failed, setFailed] = useState(true);
  // Demo recovery uses local data. Replace this handler with your application's query retry.
  return (
    <TimelineSurface aria-labelledby="retry-activity-title" className="max-w-xl">
      <TimelineHeader>
        <div>
          <TimelineSurfaceTitle id="retry-activity-title">
            <ClockIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />{' '}
            Recent activity
          </TimelineSurfaceTitle>
          <TimelineSurfaceDescription>Keep errors local to the feed.</TimelineSurfaceDescription>
        </div>
      </TimelineHeader>
      <TimelineBody>
        <div role="status" aria-live="polite" className="sr-only">
          {failed ? 'Activity could not be loaded.' : 'Activity loaded.'}
        </div>
        {failed ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <ErrorIllustration className="w-36" />
            <div>
              <h3 className="text-sm font-medium">We couldn't load your activity</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Your existing work is safe. Give the feed another try.
              </p>
            </div>
            <Button variant="outline" onClick={() => setFailed(false)}>
              <RotateLeftIcon aria-hidden="true" /> Try again
            </Button>
          </div>
        ) : (
          <Timeline aria-label="Recovered activity">
            <TimelineItem status="complete">
              <TimelineConnector />
              <TimelineMarker>
                <CheckIcon />
              </TimelineMarker>
              <TimelineContent>
                Project review completed
                <TimelineTime dateTime="2026-11-01T10:00:00Z" className="mt-1 block">
                  November 1, 2026 · 10:00 AM UTC
                </TimelineTime>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        )}
      </TimelineBody>
    </TimelineSurface>
  );
}
