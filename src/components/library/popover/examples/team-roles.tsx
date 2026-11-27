'use client';

import { Fragment, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  createPopoverController,
  Popover,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import {
  Select,
  SelectContent,
  SelectField,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { Separator } from '@/components/library/separator';
import { PencilIcon } from '@/components/library/soft-icons';

type Member = {
  id: string;
  name: string;
  handle: string;
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer';
};

const initialMembers: Member[] = [
  { id: 'hollis', name: 'Hollis Grant', handle: '@hollis', role: 'Owner' },
  { id: 'ines', name: 'Inès Moreau', handle: '@ines', role: 'Editor' },
  { id: 'kofi', name: 'Kofi Mensah', handle: '@kofi', role: 'Viewer' },
];

const editableRoles: { value: Member['role']; label: string }[] = [
  { value: 'Admin', label: 'Admin' },
  { value: 'Editor', label: 'Editor' },
  { value: 'Viewer', label: 'Viewer' },
];

function PopoverTeamRolesDemo() {
  const [controller] = useState(() => createPopoverController<Member>());
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [log, setLog] = useState(
    'Click Edit on different members to see the shared popover glide.',
  );

  const newest = members[members.length - 1];

  return (
    <div className="w-full max-w-2xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">Workspace members</span>
        <Button
          size="xs"
          variant="outline"
          onClick={async (event) => {
            const result = await controller.open({
              payload: newest,
              anchor: event.currentTarget,
            });
            setLog(
              `Closed (${result.reason})${result.returnValue ? ` · returned "${result.returnValue}"` : ''}.`,
            );
          }}
        >
          Edit {newest.name.split(' ')[0]}
        </Button>
      </div>

      <ul className="m-0 flex list-none flex-col overflow-hidden rounded-lg border border-border bg-card p-0 shadow-sm sm:flex-row">
        {members.map((member, index) => (
          <Fragment key={member.id}>
            {index > 0 && (
              <li aria-hidden="true" className="flex shrink-0">
                <Separator className="sm:hidden" />
                <Separator orientation="vertical" className="hidden sm:block" />
              </li>
            )}
            <li className="flex min-w-0 flex-1 items-center justify-between gap-2.5 px-3.5 py-2.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-foreground">
                    {member.name}
                  </span>
                  <Badge
                    size="xs"
                    status={member.role === 'Owner' ? 'info' : 'neutral'}
                    icon={null}
                  >
                    {member.role}
                  </Badge>
                </div>
                <p className="m-0 mt-0.5 truncate font-mono text-xs text-muted-foreground">
                  {member.handle}
                </p>
              </div>

              <PopoverTrigger
                controller={controller}
                payload={member}
                disabled={member.role === 'Owner'}
                focusableWhenDisabled
                variant="ghost"
                size="icon-sm"
                aria-label={
                  member.role === 'Owner'
                    ? `${member.name} is Owner and cannot be edited`
                    : `Edit role for ${member.name}`
                }
              >
                <PencilIcon aria-hidden="true" />
              </PopoverTrigger>
            </li>
          </Fragment>
        ))}
      </ul>

      <Popover
        controller={controller}
        onPayloadChange={(payload) => {
          const member = payload as Member | undefined;
          if (member) setLog(`Editing role for ${member.name}.`);
        }}
      >
        <PopoverContent<Member> arrow align="end" sideOffset={10} className="w-64">
          {({ payload }) => (
            <>
              <PopoverHeader>
                <PopoverTitle>{payload?.name ?? 'Member role'}</PopoverTitle>
                <PopoverClose aria-label="Close role editor" />
                <PopoverDescription>Choose what this member can change.</PopoverDescription>
              </PopoverHeader>
              <form
                method="dialog"
                onSubmit={(event) => {
                  const submitter = (event.nativeEvent as SubmitEvent)
                    .submitter as HTMLButtonElement | null;
                  if (submitter?.value !== 'save' || !payload) return;
                  const nextRole = String(
                    new FormData(event.currentTarget).get('role'),
                  ) as Member['role'];
                  setMembers((current) =>
                    current.map((entry) =>
                      entry.id === payload.id ? { ...entry, role: nextRole } : entry,
                    ),
                  );
                  setLog(`Updated ${payload.name} to ${nextRole}.`);
                }}
              >
                <PopoverBody>
                  <Select
                    key={payload?.id}
                    size="sm"
                    name="role"
                    items={editableRoles}
                    defaultValue={payload?.role === 'Owner' ? 'Admin' : (payload?.role ?? 'Viewer')}
                  >
                    <SelectField>
                      <SelectLabel>Role</SelectLabel>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {editableRoles.map((role) => (
                          <SelectItem key={role.value} value={role.value}>
                            {role.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </SelectField>
                  </Select>
                </PopoverBody>
                <PopoverFooter className="justify-end">
                  <Button type="submit" value="cancel" formNoValidate variant="outline" size="xs">
                    Cancel
                  </Button>
                  <Button type="submit" value="save" size="xs">
                    Save role
                  </Button>
                </PopoverFooter>
              </form>
            </>
          )}
        </PopoverContent>
      </Popover>

      <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
        {log}
      </p>
    </div>
  );
}

export { PopoverTeamRolesDemo };
