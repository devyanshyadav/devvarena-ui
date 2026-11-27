'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  createTimelineController,
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  type TimelineStatus,
  TimelineTime,
  TimelineTitle,
} from '@/components/library/timeline';

//#region horizontal
const milestones = [
  { value: 'received', title: 'Order received', status: 'complete' },
  { value: 'packed', title: 'Packed', status: 'current' },
  { value: 'shipped', title: 'Shipped', status: 'upcoming' },
] satisfies { value: string; title: string; status: TimelineStatus }[];

export function TimelineHorizontalDemo() {
  const [controller] = useState(createTimelineController);

  return (
    <div className="grid w-full max-w-xl gap-4">
      <Button className="justify-self-start" onClick={() => controller.focus('shipped')}>
        Focus shipping milestone
      </Button>
      <Timeline aria-label="Order progress" controller={controller} loop orientation="horizontal">
        {milestones.map(({ value, title, status }) => (
          <TimelineItem key={value} value={value} status={status}>
            <TimelineMarker />
            <TimelineConnector />
            <TimelineTitle>{title}</TimelineTitle>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}

//#endregion horizontal

//#region feed
const updates = [
  { date: '2026-11-16', title: 'Design approved', description: 'The team approved the new flow.' },
  { date: '2026-11-15', title: 'Review completed', description: 'Feedback was resolved.' },
  {
    date: '2026-11-14',
    title: 'Draft shared',
    description: 'The first draft is ready for review.',
  },
];

export function TimelineFeedDemo() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="grid w-full max-w-xl gap-4">
      <Timeline aria-label="Project updates" feed>
        {updates.slice(0, expanded ? updates.length : 2).map(({ date, title, description }) => (
          <TimelineItem key={date} value={date}>
            <TimelineMarker />
            <TimelineConnector />
            <TimelineTitle>{title}</TimelineTitle>
            <TimelineTime dateTime={date}>November {Number(date.slice(-2))}</TimelineTime>
            <TimelineDescription>{description}</TimelineDescription>
          </TimelineItem>
        ))}
      </Timeline>
      <Button className="justify-self-start" disabled={expanded} onClick={() => setExpanded(true)}>
        {expanded ? 'All updates loaded' : 'Load earlier updates'}
      </Button>
    </div>
  );
}
//#endregion feed
