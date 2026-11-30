'use client';

import { useId, useState } from 'react';
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/library/alert';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItemIndicator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import {
  DvArchive,
  DvBell,
  DvCheck,
  DvDots,
  DvRotateLeft,
  DvSliders,
} from '@/components/library/dv-icons';
import { DvMagnifier, DvTray } from '@/components/library/dv-illustrations';
import {
  NotificationInbox,
  NotificationInboxActions,
  NotificationInboxAvatar,
  NotificationInboxContent,
  NotificationInboxEmpty,
  NotificationInboxFooter,
  NotificationInboxHeader,
  NotificationInboxItem,
  NotificationInboxList,
  NotificationInboxMetadata,
  NotificationInboxPanel,
  NotificationInboxTab,
  NotificationInboxTabList,
  NotificationInboxTabs,
  NotificationInboxTitle,
  NotificationInboxViewport,
} from '@/components/library/notification-inbox';
import { Popover, PopoverBody, PopoverContent, PopoverTrigger } from '@/components/library/popover';
import { Separator } from '@/components/library/separator';

type Notice = {
  id: string;
  actor: string;
  initials: string;
  text: string;
  time: string;
  datetime: string;
  workspace: string;
  category: 'inbox' | 'general';
  unread: boolean;
  archived: boolean;
  invitation?: 'pending' | 'accepted' | 'declined';
};
const initial: Notice[] = [
  {
    id: '1',
    actor: 'Alex',
    initials: 'AM',
    text: 'updated the contact page',
    time: '12 minutes ago',
    datetime: '2026-10-29T09:00:00Z',
    workspace: 'Studio',
    category: 'inbox',
    unread: true,
    archived: false,
  },
  {
    id: '2',
    actor: 'Sam',
    initials: 'SK',
    text: 'commented on your design review',
    time: '1 hour ago',
    datetime: '2026-10-29T08:12:00Z',
    workspace: 'Workspace',
    category: 'inbox',
    unread: true,
    archived: false,
  },
  {
    id: '3',
    actor: 'Jamie',
    initials: 'JL',
    text: 'invited you to the design system',
    time: '2 hours ago',
    datetime: '2026-10-29T07:12:00Z',
    workspace: 'Studio',
    category: 'inbox',
    unread: true,
    archived: false,
    invitation: 'pending',
  },
  {
    id: '4',
    actor: 'Morgan',
    initials: 'MT',
    text: 'published the latest project update',
    time: '3 hours ago',
    datetime: '2026-10-29T06:12:00Z',
    workspace: 'Workspace',
    category: 'general',
    unread: false,
    archived: false,
  },
  {
    id: '16',
    actor: 'Pat',
    initials: 'PJ',
    text: 'archived the old marketing campaign board',
    time: '2 days ago',
    datetime: '2026-10-27T06:12:00Z',
    workspace: 'Studio',
    category: 'general',
    unread: false,
    archived: true,
  },
];

export function NotificationInboxPopoverDemo() {
  const id = useId();
  const [notices, setNotices] = useState(initial);
  const [tab, setTab] = useState('inbox');
  const [filter, setFilter] = useState('all');
  const [archiving, setArchiving] = useState<Set<string>>(() => new Set());
  const [message, setMessage] = useState('');
  const unread = notices.filter((notice) => notice.unread && !notice.archived).length;
  const update = (noticeId: string, patch: Partial<Notice>) =>
    setNotices((current) =>
      current.map((notice) => (notice.id === noticeId ? { ...notice, ...patch } : notice)),
    );
  const body = (
    <>
      <NotificationInboxHeader>
        <NotificationInboxTitle id={`${id}-title`} className="flex items-center gap-2.5">
          <DvBell aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
          Notifications
        </NotificationInboxTitle>
        <Button
          variant="ghost"
          size="sm"
          disabled={!unread}
          onClick={() => {
            setNotices((current) => current.map((notice) => ({ ...notice, unread: false })));
            setMessage('All notifications marked as read.');
          }}
        >
          Mark all as read
        </Button>
      </NotificationInboxHeader>
      <NotificationInboxTabs value={tab} onValueChange={(value) => setTab(String(value))}>
        <div className="flex items-center bg-muted">
          <NotificationInboxTabList aria-label="Notification views" className="min-w-0 flex-1">
            {['inbox', 'general', 'archived'].map((view) => (
              <NotificationInboxTab key={view} value={view}>
                {view === 'inbox' ? 'Inbox' : view === 'general' ? 'General' : 'Archived'}
                <Badge size="xs" icon={null}>
                  {
                    notices.filter((notice) =>
                      view === 'archived'
                        ? notice.archived
                        : !notice.archived && notice.category === view && notice.unread,
                    ).length
                  }
                </Badge>
              </NotificationInboxTab>
            ))}
          </NotificationInboxTabList>
          <Separator orientation="vertical" className="mx-1 h-6 self-center" />
          <DropdownMenu>
            <DropdownMenuTrigger
              variant="ghost"
              size="icon-sm"
              aria-label={`Filter notifications: ${filter}`}
              className="me-1 shrink-0"
            >
              <DvSliders aria-hidden="true" />
              {filter !== 'all' && (
                <span
                  aria-hidden="true"
                  className="absolute end-1 top-1 size-1.5 rounded-full bg-primary"
                />
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" mobileTitle="Filter notifications">
              <DropdownMenuRadioGroup value={filter} onValueChange={setFilter}>
                <DropdownMenuRadioItem value="all">
                  All notifications
                  <DropdownMenuItemIndicator />
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="unread">
                  Unread only
                  <DropdownMenuItemIndicator />
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="read">
                  Read only
                  <DropdownMenuItemIndicator />
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <PopoverBody className="p-0">
          <NotificationInboxViewport slide>
            {['inbox', 'general', 'archived'].map((view) => {
              const visible = notices.filter(
                (notice) =>
                  (view === 'archived'
                    ? notice.archived
                    : !notice.archived && notice.category === view) &&
                  (filter === 'all' || (filter === 'unread' ? notice.unread : !notice.unread)),
              );
              return (
                <NotificationInboxPanel key={view} value={view}>
                  {visible.length ? (
                    <NotificationInboxList
                      viewportProps={{ className: ' overflow-visible' }}
                      aria-label={`${view} notifications`}
                    >
                      {visible.map((notice) => {
                        const content = (
                          <>
                            <span className="relative shrink-0" aria-hidden="true">
                              <NotificationInboxAvatar>{notice.initials}</NotificationInboxAvatar>
                              {notice.unread && (
                                <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full bg-primary ring-2 ring-card" />
                              )}
                            </span>
                            <NotificationInboxContent>
                              <p className="m-0 text-sm leading-relaxed">
                                <span className="font-semibold">{notice.actor}</span> {notice.text}
                              </p>
                              <NotificationInboxMetadata>
                                <time dateTime={notice.datetime}>{notice.time}</time> ·{' '}
                                {notice.workspace}
                              </NotificationInboxMetadata>
                              {notice.invitation === 'pending' && (
                                <NotificationInboxActions>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      update(notice.id, { invitation: 'declined', unread: false });
                                      setMessage('Invitation declined.');
                                    }}
                                  >
                                    Decline
                                  </Button>
                                  <Button
                                    size="sm"
                                    onClick={() => {
                                      update(notice.id, { invitation: 'accepted', unread: false });
                                      setMessage('Invitation accepted.');
                                    }}
                                  >
                                    Accept
                                  </Button>
                                </NotificationInboxActions>
                              )}
                              {notice.invitation && notice.invitation !== 'pending' && (
                                <Badge
                                  size="sm"
                                  status={notice.invitation === 'accepted' ? 'success' : 'neutral'}
                                >
                                  {notice.invitation === 'accepted' ? 'Accepted' : 'Declined'}
                                </Badge>
                              )}
                            </NotificationInboxContent>
                            <div className="flex shrink-0 self-stretch items-center">
                              <DropdownMenu>
                                <DropdownMenuTrigger
                                  variant="ghost"
                                  size="icon-sm"
                                  aria-label={`More actions for ${notice.actor}'s notification`}
                                  title="More actions"
                                >
                                  <DvDots aria-hidden="true" className="size-5 rotate-90" />
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" mobileTitle="Notification actions">
                                  <DropdownMenuItem
                                    onSelect={() => {
                                      update(notice.id, { unread: !notice.unread });
                                      setMessage(
                                        notice.unread
                                          ? 'Notification marked as read.'
                                          : 'Notification marked as unread.',
                                      );
                                    }}
                                  >
                                    <DvCheck aria-hidden="true" />
                                    {notice.unread ? 'Mark as read' : 'Mark as unread'}
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onSelect={() => {
                                      setArchiving((current) => new Set(current).add(notice.id));
                                      setMessage(
                                        notice.archived
                                          ? 'Notification restored.'
                                          : 'Notification archived.',
                                      );
                                    }}
                                  >
                                    {notice.archived ? (
                                      <DvRotateLeft aria-hidden="true" />
                                    ) : (
                                      <DvArchive aria-hidden="true" />
                                    )}
                                    {notice.archived ? 'Restore to inbox' : 'Archive'}
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </>
                        );
                        return (
                          <NotificationInboxItem
                            key={notice.id}
                            unread={notice.unread}
                            inert={archiving.has(notice.id) || undefined}
                            data-exiting={archiving.has(notice.id) ? '' : undefined}
                            className={
                              archiving.has(notice.id)
                                ? 'animate-out fade-out slide-out-to-left-full fill-mode-forwards duration-250 ease-in rtl:slide-out-to-right-full motion-reduce:duration-1'
                                : undefined
                            }
                            onAnimationEnd={(event) => {
                              if (event.target !== event.currentTarget || !archiving.has(notice.id))
                                return;
                              update(notice.id, { archived: !notice.archived });
                              setArchiving((current) => {
                                const next = new Set(current);
                                next.delete(notice.id);
                                return next;
                              });
                            }}
                          >
                            {content}
                          </NotificationInboxItem>
                        );
                      })}
                    </NotificationInboxList>
                  ) : (
                    <NotificationInboxEmpty>
                      {filter === 'all' ? (
                        <DvTray className="mx-auto mb-3 w-36" />
                      ) : (
                        <DvMagnifier className="mx-auto mb-3 w-36" />
                      )}
                      {filter === 'all' ? "You're all caught up." : 'No matching notifications.'}
                      <br />
                      No notifications in this view.
                    </NotificationInboxEmpty>
                  )}
                </NotificationInboxPanel>
              );
            })}
          </NotificationInboxViewport>
        </PopoverBody>
      </NotificationInboxTabs>
      <NotificationInboxFooter>
        <span>{`${unread} unread notifications`}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setNotices(initial);
            setArchiving(new Set());
            setMessage('Sample notifications restored.');
          }}
        >
          Reset demo
        </Button>
        {message ? (
          <Alert key={message} tone="info" variant="soft" size="sm" duration={4000} role="status">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>{message}</AlertTitle>
            </AlertContent>
          </Alert>
        ) : null}
      </NotificationInboxFooter>
    </>
  );
  return (
    <Popover>
      <PopoverTrigger
        variant="outline"
        size="icon-md"
        aria-label={`Notifications, ${unread} unread`}
      >
        <DvBell aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent
        render={<NotificationInbox />}
        className="w-[min(28rem,var(--available-width))] gap-0 bg-card p-1 text-card-foreground"
        aria-labelledby={`${id}-title`}
      >
        {body}
      </PopoverContent>
    </Popover>
  );
}
