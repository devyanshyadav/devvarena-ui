'use client';

import { useId, useState } from 'react';
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/library/alert';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderText,
  CardTitle,
} from '@/components/library/card';
import { Clipboard, ClipboardTrigger } from '@/components/library/clipboard';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import {
  DvClock,
  DvCopy,
  DvDots,
  DvMail,
  DvRotateLeft,
  DvSend,
  DvShieldCheck,
  DvTrash,
  DvUser,
  DvUsers,
} from '@/components/library/dv-icons';
import { DvCanvasGrid, DvTray } from '@/components/library/dv-illustrations';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import {
  List,
  ListEmpty,
  ListHeader,
  ListItem,
  ListItemAction,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItems,
  ListItemTitle,
} from '@/components/library/list';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { Separator } from '@/components/library/separator';
import {
  inviteFormClassName,
  memberInitials,
  memberRowClassName,
} from '@/components/library/team-access/examples/helper';
import { cn } from '@/lib/utils';

type Person = {
  id: string;
  name: string;
  email: string;
  role: string;
  pending: boolean;
  exiting?: boolean;
};

export function TeamAccessDemo() {
  const id = useId();
  const [role, setRole] = useState('member');
  const [message, setMessage] = useState('');
  const [people, setPeople] = useState<Person[]>([
    {
      id: 'alex',
      name: 'Alex Morgan',
      email: 'alex@studio.example',
      role: 'admin',
      pending: false,
    },
    { id: 'sam', name: 'Sam Rivera', email: 'sam@studio.example', role: 'member', pending: false },
    {
      id: 'jules',
      name: 'Jules Chen',
      email: 'jules@studio.example',
      role: 'member',
      pending: true,
    },
  ]);
  const roles = [
    { value: 'member', label: 'Member' },
    { value: 'admin', label: 'Admin' },
  ];
  return (
    <Card aria-labelledby={`${id}-title`} className="max-w-xl">
      <CardHeader>
        <CardHeaderText>
          <CardTitle as="h2" id={`${id}-title`} className="flex max-w-none items-center gap-2.5">
            <DvUsers aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />A little
            room for your team
          </CardTitle>
          <CardDescription>
            Invite someone to your workspace and choose what they can access.
          </CardDescription>
        </CardHeaderText>
      </CardHeader>
      <CardContent className="space-y-6">
        <form
          className={inviteFormClassName}
          aria-label="Invite a teammate"
          onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const email = String(new FormData(form).get('email') || '').trim();
            if (people.some((person) => person.email.toLowerCase() === email.toLowerCase())) {
              setMessage('This person already has access or an invitation.');
              return;
            }
            setPeople((current) => [
              ...current,
              { id: crypto.randomUUID(), name: email.split('@')[0], email, role, pending: true },
            ]);
            setMessage(`Invitation queued for ${email}. This demo does not send email.`);
            form.reset();
          }}
        >
          <div className="relative grid w-full min-w-0 gap-2">
            <Label htmlFor={`${id}-email`} variant="floating">
              {'Email address'}
            </Label>
            <Input
              id={`${id}-email`}
              variant="outline"
              icon={<DvMail />}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </div>
          <Select items={roles} value={role} onValueChange={(value) => setRole(String(value))}>
            <SelectTrigger aria-label="Invitation role" className="w-full md:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              alignItemWithTrigger={false}
              align="start"
              mobileTitle="Invitation role"
              className="md:min-w-44"
            >
              <SelectItem value="member" icon={<DvUser />}>
                <SelectItemText>Member</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
              <SelectItem value="admin" icon={<DvShieldCheck />}>
                <SelectItemText>Admin</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            </SelectContent>
          </Select>
          <Button type="submit">
            <DvSend aria-hidden="true" />
            Invite
          </Button>
        </form>
        {[false, true].map((pending) => {
          const sectionPeople = people.filter((person) => person.pending === pending);
          return (
            <List
              key={String(pending)}
              variant="plain"
              aria-labelledby={`${id}-${pending ? 'pending' : 'members'}`}
            >
              <ListHeader separator>
                <h3
                  id={`${id}-${pending ? 'pending' : 'members'}`}
                  className="m-0 flex w-full items-center gap-2 text-sm font-medium"
                >
                  {pending ? (
                    <DvClock aria-hidden="true" className="size-4 text-muted-foreground" />
                  ) : (
                    <DvUsers aria-hidden="true" className="size-4 text-muted-foreground" />
                  )}
                  {pending ? 'Pending invitations' : 'People with access'}
                  <Badge size="sm" icon={null} className="ms-auto tabular-nums">
                    {sectionPeople.length}
                  </Badge>
                </h3>
              </ListHeader>
              {sectionPeople.length > 0 ? (
                <ListItems
                  divided={false}
                  aria-label={pending ? 'Pending invitations' : 'Workspace members'}
                >
                  {sectionPeople.map((person) => (
                    <ListItem
                      key={person.id}
                      className={cn(memberRowClassName, 'block p-0')}
                      data-exiting={person.exiting ? '' : undefined}
                      inert={person.exiting || undefined}
                      onAnimationEnd={(event) => {
                        if (event.target === event.currentTarget && person.exiting) {
                          setPeople((current) => current.filter((entry) => entry.id !== person.id));
                        }
                      }}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="flex min-w-0 flex-wrap items-center gap-3 px-2 py-2.5">
                          <ListItemMedia
                            className={cn(
                              'size-10 rounded-lg border-0 bg-muted text-sm font-medium text-muted-foreground',
                              pending
                                ? 'border border-dashed border-border bg-transparent'
                                : person.role === 'admin' && 'bg-primary/10 text-primary',
                            )}
                          >
                            {memberInitials(person.name)}
                          </ListItemMedia>
                          <ListItemContent>
                            <ListItemTitle>{person.name}</ListItemTitle>
                            <ListItemDescription>{person.email}</ListItemDescription>
                          </ListItemContent>
                          <ListItemAction>
                            <Badge
                              size="sm"
                              status={person.role === 'admin' ? 'success' : 'neutral'}
                              icon={person.role === 'admin' ? <DvShieldCheck /> : <DvUser />}
                            >
                              {person.role === 'admin' ? 'Admin' : 'Member'}
                            </Badge>
                            <DropdownMenu>
                              <DropdownMenuTrigger
                                variant="ghost"
                                size="icon-md"
                                aria-label={`Manage ${person.name}`}
                              >
                                <DvDots aria-hidden="true" />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent mobileTitle={`Manage ${person.name}`}>
                                <DropdownMenuItem
                                  onSelect={() => {
                                    setPeople((current) =>
                                      current.map((entry) =>
                                        entry.id === person.id
                                          ? {
                                              ...entry,
                                              role: entry.role === 'admin' ? 'member' : 'admin',
                                            }
                                          : entry,
                                      ),
                                    );
                                    setMessage(`Role updated for ${person.name}.`);
                                  }}
                                >
                                  <DvShieldCheck aria-hidden="true" />
                                  Make {person.role === 'admin' ? 'member' : 'admin'}
                                </DropdownMenuItem>
                                {pending && (
                                  <DropdownMenuItem
                                    onSelect={() =>
                                      setMessage(
                                        `Reminder queued for ${person.email}. This demo does not send email.`,
                                      )
                                    }
                                  >
                                    <DvRotateLeft aria-hidden="true" />
                                    Resend invitation
                                  </DropdownMenuItem>
                                )}
                                <Clipboard
                                  className="block w-full"
                                  value={person.email}
                                  onCopySuccess={() =>
                                    setMessage(`Email copied for ${person.name}.`)
                                  }
                                  onCopyError={() =>
                                    setMessage(
                                      'Could not copy. You can select the email address in the list.',
                                    )
                                  }
                                >
                                  <ClipboardTrigger render={<DropdownMenuItem />} variant="ghost">
                                    <DvCopy aria-hidden="true" />
                                    Copy email address
                                  </ClipboardTrigger>
                                </Clipboard>
                                <Separator className="my-1" />
                                <DropdownMenuItem
                                  destructive
                                  onSelect={() => {
                                    const reducedMotion = window.matchMedia(
                                      '(prefers-reduced-motion: reduce)',
                                    ).matches;
                                    setPeople((current) =>
                                      reducedMotion
                                        ? current.filter((entry) => entry.id !== person.id)
                                        : current.map((entry) =>
                                            entry.id === person.id
                                              ? { ...entry, exiting: true }
                                              : entry,
                                          ),
                                    );
                                    setMessage(
                                      pending ? 'Invitation revoked.' : 'Workspace access removed.',
                                    );
                                  }}
                                >
                                  <DvTrash aria-hidden="true" />
                                  {pending ? 'Revoke invitation' : 'Remove access'}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </ListItemAction>
                        </div>
                      </div>
                    </ListItem>
                  ))}
                </ListItems>
              ) : (
                <ListEmpty className="flex-row items-center gap-4 py-5 text-start md:gap-4">
                  {pending ? (
                    <DvTray className="w-28 shrink-0" />
                  ) : (
                    <DvCanvasGrid className="w-28 shrink-0" />
                  )}
                  <div className="min-w-0 space-y-1">
                    <p className="m-0 text-sm font-medium text-foreground">
                      {pending ? 'All invitations settled' : 'Make room for your team'}
                    </p>
                    <p className="m-0 text-xs leading-relaxed text-muted-foreground">
                      {pending
                        ? 'New invitations will appear here until they are accepted.'
                        : 'Invite your first teammate using their email address above.'}
                    </p>
                  </div>
                </ListEmpty>
              )}
            </List>
          );
        })}
      </CardContent>
      <CardFooter separator={false} className="flex-col items-stretch gap-2">
        <p className="m-0 text-xs leading-relaxed text-muted-foreground">
          Invitations stay pending until accepted.
        </p>
        {message ? (
          <Alert key={message} tone="info" variant="soft" size="sm" duration={4000} role="status">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>{message}</AlertTitle>
            </AlertContent>
          </Alert>
        ) : null}
      </CardFooter>
    </Card>
  );
}
