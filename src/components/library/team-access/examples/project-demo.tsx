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
import {
  Clipboard,
  ClipboardIcon,
  ClipboardLabel,
  ClipboardTrigger,
} from '@/components/library/clipboard';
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
  DvCaretDown,
  DvCopy,
  DvLink,
  DvMail,
  DvRotateLeft,
  DvSend,
  DvShieldCheck,
  DvTrash,
  DvUsers,
} from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import {
  List,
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

type Collaborator = {
  id: string;
  name: string;
  email: string;
  permission: 'owner' | 'view' | 'edit';
  pending?: boolean;
  exiting?: boolean;
};

export function TeamAccessProjectDemo() {
  const fieldId = useId();
  const id = useId();
  const [permission, setPermission] = useState('view');
  const [scope, setScope] = useState('restricted');
  const [message, setMessage] = useState('');

  const [people, setPeople] = useState<Collaborator[]>([
    { id: 'owner', name: 'Alex Morgan', email: 'alex@studio.example', permission: 'owner' },
    { id: 'sam', name: 'Sam Rivera', email: 'sam@studio.example', permission: 'edit' },
    {
      id: 'jules',
      name: 'Jules Chen',
      email: 'jules@studio.example',
      permission: 'view',
      pending: true,
    },
  ]);
  const permissions = [
    { value: 'view', label: 'Can view' },
    { value: 'edit', label: 'Can edit' },
  ];
  const scopes = [
    { value: 'restricted', label: 'Only invited people' },
    { value: 'anyone', label: 'Anyone with the link' },
  ];
  const shareUrl = 'https://studio.example/projects/design-system';
  return (
    <Card aria-labelledby={`${id}-title`} className="max-w-xl">
      <CardHeader>
        <CardHeaderText>
          <CardTitle as="h2" id={`${id}-title`} className="flex max-w-none items-center gap-2.5">
            <DvUsers aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
            Invite to your project
          </CardTitle>
          <CardDescription>Bring your collaborators into the conversation.</CardDescription>
        </CardHeaderText>
      </CardHeader>
      <CardContent className="space-y-6">
        <section
          aria-labelledby={`${id}-link`}
          className="space-y-4 rounded-md border border-border bg-muted/40 p-4"
        >
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 id={`${id}-link`} className="m-0 flex items-center gap-2 text-sm font-medium">
                <DvLink aria-hidden="true" className="size-4" />
                Link to share
              </h3>
              <p className="m-0 mt-1 text-xs leading-relaxed text-muted-foreground">
                {scope === 'anyone'
                  ? 'Anyone with the link can view this project.'
                  : 'Only invited people can open this project.'}
              </p>
            </div>
            <Select
              popupStyle="joined"
              size="sm"
              items={scopes}
              value={scope}
              onValueChange={(value) => {
                setScope(String(value));
                setMessage(
                  value === 'anyone'
                    ? 'Link sharing enabled locally.'
                    : 'Link restricted to invited people.',
                );
              }}
            >
              <SelectTrigger aria-label="Link access" className="w-full md:w-52">
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false} mobileTitle="Link access">
                <SelectItem value="restricted">
                  <SelectItemText>Only invited people</SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
                <SelectItem value="anyone">
                  <SelectItemText>Anyone with the link</SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-end">
            <div className="relative grid w-full min-w-0 gap-2">
              <Label htmlFor={`${fieldId}-1`} variant="floating">
                {'Project link'}
              </Label>
              <Input
                id={`${fieldId}-1`}
                variant="outline"
                icon={<DvLink />}
                containerProps={{ className: 'min-w-0 flex-1' }}
                value={shareUrl}
                readOnly
                onFocus={(event) => event.currentTarget.select()}
              />
            </div>
            <Clipboard
              className="shrink-0"
              value={shareUrl}
              onCopySuccess={() => setMessage('Share link copied.')}
              onCopyError={() =>
                setMessage('Copy is unavailable. Select the link and copy it manually.')
              }
            >
              <ClipboardTrigger className={"text-sm"} variant="outline">
                <ClipboardIcon className='size-4' />
                <ClipboardLabel
                  idle={'Copy Link'}
                  copied={'Link Copied'}
                />
              </ClipboardTrigger>
            </Clipboard>
          </div>
        </section>
        <form
          className={cn(inviteFormClassName, 'md:grid-cols-[minmax(0,1fr)_auto]')}
          aria-label="Invite a collaborator"
          onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const email = String(new FormData(form).get('email') || '').trim();
            if (people.some((person) => person.email.toLowerCase() === email.toLowerCase())) {
              setMessage('This person already has access or a pending invitation.');
              return;
            }
            setPeople((current) => [
              ...current,
              {
                id: crypto.randomUUID(),
                name: email.split('@')[0],
                email,
                permission: permission === 'edit' ? 'edit' : 'view',
                pending: true,
              },
            ]);
            setMessage(`Invitation queued for ${email}. This example does not send email.`);
            form.reset();
          }}
        >
          <div className="relative min-w-0">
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
                className="pe-32"
              />
            </div>
            <div className="absolute inset-y-0 end-1 flex items-center">
              <Select
                items={permissions}
                value={permission}
                onValueChange={(value) => setPermission(String(value))}
              >
                <SelectTrigger
                  size='sm'
                  aria-label="Invitation permission"
                  className=" w-auto shrink-0 gap-2 border-transparent bg-transparent px-2 shadow-none hover:border-transparent focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-ring/20 data-popup-open:border-transparent data-popup-open:ring-0 dark:bg-transparent"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  alignItemWithTrigger={false}
                  mobileTitle="Invitation permission"
                  className="md:min-w-40"
                >
                  <SelectItem value="view">
                    <SelectItemText>Can view</SelectItemText>
                    <SelectItemIndicator />
                  </SelectItem>
                  <SelectItem value="edit">
                    <SelectItemText>Can edit</SelectItemText>
                    <SelectItemIndicator />
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button type="submit">
            <DvSend aria-hidden="true" />
            Send invite
          </Button>
        </form>
        <List
          variant="plain"
          className="min-w-0 gap-2 p-0 [--surface-padding:1.3rem] md:[--surface-padding:1.5rem]"
          aria-labelledby={`${id}-members`}
        >
          <ListHeader separator className="py-0">
            <h3
              id={`${id}-members`}
              className="m-0 flex w-full items-center justify-between gap-2 text-sm font-medium"
            >
              Project members
              <Badge size="sm" icon={null} className="tabular-nums">
                {people.filter((person) => !person.exiting).length}
              </Badge>
            </h3>
          </ListHeader>
          <ListItems divided={false} aria-label="Project collaborators">
            {people.map((person) => (
              <ListItem
                key={person.id}
                className={cn(memberRowClassName, 'block p-0')}
                inert={person.exiting || undefined}
                data-exiting={person.exiting ? '' : undefined}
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
                        person.pending
                          ? 'border border-dashed border-border bg-transparent'
                          : 'bg-primary/10 text-primary',
                      )}
                    >
                      {memberInitials(person.name)}
                    </ListItemMedia>
                    <ListItemContent>
                      <ListItemTitle>
                        {person.name}
                        {person.permission === 'owner' && (
                          <span className="font-normal text-muted-foreground"> (you)</span>
                        )}
                      </ListItemTitle>
                      <ListItemDescription>
                        {person.email}
                        {person.pending && ' · Invitation sent'}
                      </ListItemDescription>
                    </ListItemContent>
                    <ListItemAction>
                      {person.permission === 'owner' ? (
                        <Badge size="sm" status="success" icon={<DvShieldCheck />}>
                          Owner
                        </Badge>
                      ) : (
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            variant="ghost"
                            size="sm"
                            aria-label={`Permissions for ${person.name}`}
                          >
                            <span className="whitespace-nowrap">
                              {person.permission === 'edit' ? 'Can edit' : 'Can view'}
                            </span>
                            <DvCaretDown aria-hidden="true" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent mobileTitle={`Permissions for ${person.name}`}>
                            <DropdownMenuRadioGroup
                              value={person.permission}
                              onValueChange={(value) => {
                                if (value !== 'edit' && value !== 'view') return;
                                setPeople((current) =>
                                  current.map((entry) =>
                                    entry.id === person.id
                                      ? { ...entry, permission: value }
                                      : entry,
                                  ),
                                );
                                setMessage(`Permissions updated for ${person.name}.`);
                              }}
                            >
                              <DropdownMenuRadioItem value="edit">
                                Can edit
                                <DropdownMenuItemIndicator />
                              </DropdownMenuRadioItem>
                              <DropdownMenuRadioItem value="view">
                                Can view
                                <DropdownMenuItemIndicator />
                              </DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                            {person.pending && (
                              <>
                                <Separator className="my-1" />
                                <DropdownMenuItem
                                  onSelect={() =>
                                    setMessage(
                                      `Reminder queued for ${person.email}. No email is sent by this example.`,
                                    )
                                  }
                                >
                                  <DvRotateLeft aria-hidden="true" />
                                  Resend invitation
                                </DropdownMenuItem>
                              </>
                            )}
                            <Separator className="my-1" />
                            <DropdownMenuItem
                              destructive
                              onSelect={() => {
                                const reduced = window.matchMedia(
                                  '(prefers-reduced-motion: reduce)',
                                ).matches;
                                setPeople((current) =>
                                  reduced
                                    ? current.filter((entry) => entry.id !== person.id)
                                    : current.map((entry) =>
                                      entry.id === person.id
                                        ? { ...entry, exiting: true }
                                        : entry,
                                    ),
                                );
                                setMessage(
                                  person.pending ? 'Invitation revoked.' : 'Access removed.',
                                );
                              }}
                            >
                              <DvTrash aria-hidden="true" />
                              {person.pending ? 'Revoke invitation' : 'Remove access'}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </ListItemAction>
                  </div>
                </div>
              </ListItem>
            ))}
          </ListItems>
        </List>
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
