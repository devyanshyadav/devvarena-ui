'use client';

import { useState } from 'react';
import { Badge } from '@/components/library/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItemIndicator,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import { Separator } from '@/components/library/separator';
import {
  CalendarIcon,
  FileDocumentIcon,
  FolderIcon,
  SlidersIcon,
  SummaryIcon,
  UsersIcon,
} from '@/components/library/soft-icons';
import {
  Timeline,
  TimelineBody,
  TimelineBranch,
  TimelineBranchTrigger,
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

export function TimelineCompanyDemo() {
  const [filter, setFilter] = useState('all');
  const recent = [
    {
      id: 'file',
      kind: 'files',
      actor: 'Alex Morgan',
      initials: 'AM',
      action: 'added a file to the workspace',
      time: 'Today, 10:20 AM UTC',
      date: '2026-11-01T10:20:00Z',
      icon: FileDocumentIcon,
    },
    {
      id: 'collection',
      kind: 'files',
      actor: 'Sam Rivera',
      initials: 'SR',
      action: 'added Northstar to Customer success',
      time: 'Today, 9:45 AM UTC',
      date: '2026-11-01T09:45:00Z',
      icon: FolderIcon,
    },
    {
      id: 'comment',
      kind: 'comments',
      actor: 'Casey Chen',
      initials: 'CC',
      action: 'left a handoff note',
      time: 'Yesterday, 4:00 PM UTC',
      date: '2026-10-31T16:00:00Z',
      icon: SummaryIcon,
    },
  ];
  const visible = recent.filter((event) => filter === 'all' || event.kind === filter);

  return (
    <TimelineSurface aria-labelledby="company-activity-title" className="max-w-2xl">
      <TimelineHeader>
        <div>
          <TimelineSurfaceTitle id="company-activity-title">
            <UsersIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />{' '}
            Northstar activity
          </TimelineSurfaceTitle>
          <TimelineSurfaceDescription>
            Meetings, shared files, and the conversations between them.
          </TimelineSurfaceDescription>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger variant="outline" size="sm">
            <SlidersIcon aria-hidden="true" /> Filters
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" mobileTitle="Filter activity">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Activity type</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={filter} onValueChange={setFilter}>
                <DropdownMenuRadioItem value="all">
                  All activity
                  <DropdownMenuItemIndicator />
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="meetings">
                  Meetings
                  <DropdownMenuItemIndicator />
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="files">
                  Files and collections
                  <DropdownMenuItemIndicator />
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="comments">
                  Comments
                  <DropdownMenuItemIndicator />
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </TimelineHeader>
      <TimelineBody className="space-y-6">
        <p role="status" className="sr-only">
          Showing{' '}
          {filter === 'all'
            ? 'all activity'
            : filter === 'files'
              ? 'files and collections'
              : filter}
          .
        </p>
        {(filter === 'all' || filter === 'meetings') && (
          <section aria-labelledby="company-upcoming-title">
            <div className="mb-4 flex items-center gap-3">
              <h3 id="company-upcoming-title" className="text-xs font-medium text-muted-foreground">
                Upcoming
              </h3>
              <Separator className="flex-1" />
            </div>
            <Timeline aria-label="Upcoming company meetings" connectorStyle="dashed">
              <TimelineItem variant="card" status="upcoming">
                <TimelineConnector />
                <TimelineMarker variant="outline">
                  <CalendarIcon />
                </TimelineMarker>
                <TimelineContent>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge status="warning" size="sm" icon={<CalendarIcon />}>
                      Scheduled
                    </Badge>
                    <TimelineTime dateTime="2026-11-02T16:00:00Z">
                      November 2 · 4:00–5:00 PM UTC
                    </TimelineTime>
                  </div>
                  <h4 className="mt-3 text-sm font-medium">
                    Northstar × Studio — project check-in
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Review the handoff and agree on the next milestone.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span aria-hidden="true" className="flex -space-x-1.5 rtl:space-x-reverse">
                      {['AM', 'SR', 'CC', 'JL'].map((initials) => (
                        <span
                          key={initials}
                          className="inline-flex size-6 items-center justify-center rounded-md border-2 border-background bg-muted text-[9px] font-medium text-foreground"
                        >
                          {initials}
                        </span>
                      ))}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Alex, Sam, Casey and Jordan are invited
                    </span>
                  </div>
                </TimelineContent>
                <TimelineBranch>
                  <TimelineBranchTrigger>
                    <span className="group-open/timeline-branch:hidden">
                      Show 2 more upcoming activities
                    </span>
                    <span className="hidden group-open/timeline-branch:inline">
                      Hide upcoming activities
                    </span>
                  </TimelineBranchTrigger>
                  <Timeline
                    aria-label="More upcoming company activities"
                    connectorStyle="dashed"
                    className="pt-3"
                  >
                    <TimelineItem status="upcoming">
                      <TimelineConnector />
                      <TimelineMarker variant="plain">
                        <CalendarIcon />
                      </TimelineMarker>
                      <TimelineContent>
                        <h5 className="text-sm font-medium">Customer onboarding walkthrough</h5>
                        <TimelineTime dateTime="2026-11-03T10:00:00Z">
                          November 3, 10:00 AM UTC
                        </TimelineTime>
                      </TimelineContent>
                    </TimelineItem>
                    <TimelineItem status="upcoming">
                      <TimelineMarker variant="plain">
                        <UsersIcon />
                      </TimelineMarker>
                      <TimelineContent>
                        <h5 className="text-sm font-medium">Success team introduction</h5>
                        <TimelineTime dateTime="2026-11-04T14:00:00Z">
                          November 4, 2:00 PM UTC
                        </TimelineTime>
                      </TimelineContent>
                    </TimelineItem>
                  </Timeline>
                </TimelineBranch>
              </TimelineItem>
            </Timeline>
          </section>
        )}
        {visible.length > 0 && (
          <section aria-labelledby="company-recent-title">
            <div className="mb-4 flex items-center gap-3">
              <h3 id="company-recent-title" className="text-xs font-medium text-muted-foreground">
                This week
              </h3>
              <Separator className="flex-1" />
            </div>
            <Timeline aria-label="Recent company activity">
              {visible.map(({ id, actor, initials, action, date, time, icon: Icon }) => (
                <TimelineItem key={id} variant={id === 'comment' ? 'card' : 'inline'}>
                  <TimelineConnector />
                  <TimelineMarker>
                    <Icon />
                  </TimelineMarker>
                  <TimelineContent>
                    <div className="flex min-w-0 items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-[9px] font-medium"
                      >
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <p>
                          <strong className="font-medium">{actor}</strong> {action}
                        </p>
                        <TimelineTime dateTime={date}>{time}</TimelineTime>
                      </div>
                    </div>
                    {id === 'file' && (
                      <span className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 text-xs">
                        <FileDocumentIcon
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-muted-foreground"
                        />
                        <span className="min-w-0 break-all">northstar-sales-brief.pdf</span>
                      </span>
                    )}
                    {id === 'comment' && (
                      <blockquote className="mt-3 border-s-2 border-primary/25 ps-3 text-sm leading-relaxed text-muted-foreground">
                        The handoff is approved. Let's introduce the customer success team and keep
                        the momentum going.
                      </blockquote>
                    )}
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </section>
        )}
      </TimelineBody>
    </TimelineSurface>
  );
}
