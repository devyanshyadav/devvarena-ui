import { Badge } from '@/components/library/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/library/card';
import { DvArchive, DvArrowRight, DvCheck, DvClock, DvRoute } from '@/components/library/dv-icons';
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/components/library/timeline';

export function TimelineDeliveryDemo() {
  return (
    <Card aria-labelledby="delivery-timeline-title" className="max-w-xl">
      <CardHeader>
        <div>
          <CardTitle id="delivery-timeline-title" className="flex items-center gap-2">
            <DvRoute aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" /> On its
            way
          </CardTitle>
          <CardDescription>Shipment ST–2048 · Expected today</CardDescription>
        </div>
        <Badge status="progress" size="sm">
          In transit
        </Badge>
      </CardHeader>
      <CardContent>
        <Timeline aria-label="Delivery progress">
          {[
            {
              title: 'Out for delivery',
              detail: 'Your parcel is with your local courier.',
              time: 'Today, 9:15 AM',
              date: '2026-11-01T09:15:00Z',
              state: 'current' as const,
              icon: DvArrowRight,
            },
            {
              title: 'Arrived at the local depot',
              detail: 'Northside distribution center',
              time: 'Yesterday, 6:20 PM',
              date: '2026-10-31T18:20:00Z',
              state: 'complete' as const,
              icon: DvCheck,
            },
            {
              title: 'Collected from the sender',
              detail: 'Tracking updates are now available.',
              time: 'October 30, 2:00 PM',
              date: '2026-10-30T14:00:00Z',
              state: 'complete' as const,
              icon: DvArchive,
            },
            {
              title: 'Shipping label created',
              detail: 'The sender prepared your order.',
              time: 'October 30, 10:00 AM',
              date: '2026-10-30T10:00:00Z',
              state: 'complete' as const,
              icon: DvClock,
            },
          ].map(({ title, detail, time, date, state, icon: Icon }) => (
            <TimelineItem key={date} status={state}>
              <TimelineConnector />
              <TimelineMarker>
                <Icon />
              </TimelineMarker>
              <TimelineContent>
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-3">
                  <TimelineTitle>{title}</TimelineTitle>
                  <TimelineTime dateTime={date} className="mt-1 block">
                    {time}
                  </TimelineTime>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{detail}</p>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
      <CardFooter>
        <span>Updates may take a few minutes to appear.</span>
        <a
          className="inline-flex min-h-9 items-center rounded-md font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          href="mailto:support@example.com"
        >
          Contact support
        </a>
      </CardFooter>
    </Card>
  );
}
