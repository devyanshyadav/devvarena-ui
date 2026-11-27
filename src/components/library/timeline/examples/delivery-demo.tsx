import { Badge } from '@/components/library/badge';
import {
  ArchiveIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  RouteIcon,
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

export function TimelineDeliveryDemo() {
  return (
    <TimelineSurface aria-labelledby="delivery-timeline-title" className="max-w-xl">
      <TimelineHeader>
        <div>
          <TimelineSurfaceTitle id="delivery-timeline-title">
            <RouteIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" /> On
            its way
          </TimelineSurfaceTitle>
          <TimelineSurfaceDescription>Shipment ST–2048 · Expected today</TimelineSurfaceDescription>
        </div>
        <Badge status="progress" size="sm" animated>
          In transit
        </Badge>
      </TimelineHeader>
      <TimelineBody>
        <Timeline aria-label="Delivery progress">
          {[
            {
              title: 'Out for delivery',
              detail: 'Your parcel is with your local courier.',
              time: 'Today, 9:15 AM',
              date: '2026-11-01T09:15:00Z',
              state: 'current' as const,
              icon: ArrowRightIcon,
            },
            {
              title: 'Arrived at the local depot',
              detail: 'Northside distribution center',
              time: 'Yesterday, 6:20 PM',
              date: '2026-10-31T18:20:00Z',
              state: 'complete' as const,
              icon: CheckIcon,
            },
            {
              title: 'Collected from the sender',
              detail: 'Tracking updates are now available.',
              time: 'October 30, 2:00 PM',
              date: '2026-10-30T14:00:00Z',
              state: 'complete' as const,
              icon: ArchiveIcon,
            },
            {
              title: 'Shipping label created',
              detail: 'The sender prepared your order.',
              time: 'October 30, 10:00 AM',
              date: '2026-10-30T10:00:00Z',
              state: 'complete' as const,
              icon: ClockIcon,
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
      </TimelineBody>
      <TimelineFooter>
        <span>Updates may take a few minutes to appear.</span>
        <a
          className="inline-flex min-h-9 items-center rounded-md font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          href="mailto:support@example.com"
        >
          Contact support
        </a>
      </TimelineFooter>
    </TimelineSurface>
  );
}
