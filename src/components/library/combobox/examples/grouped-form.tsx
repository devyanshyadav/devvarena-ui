'use client';

import { Fragment, useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
} from '@/components/library/combobox';
import { UserIcon } from '@/components/library/soft-icons';

type Owner = {
  id: number;
  name: string;
  email: string;
  team: 'Design' | 'Engineering';
};

const groups: { label: Owner['team']; members: Owner[] }[] = [
  {
    label: 'Design',
    members: [
      { id: 101, name: 'Inès Moreau', email: 'ines@acme.dev', team: 'Design' },
      { id: 102, name: 'Wren Takahashi', email: 'wren@acme.dev', team: 'Design' },
    ],
  },
  {
    label: 'Engineering',
    members: [
      { id: 201, name: 'Hollis Grant', email: 'hollis@acme.dev', team: 'Engineering' },
      { id: 202, name: 'Kofi Mensah', email: 'kofi@acme.dev', team: 'Engineering' },
    ],
  },
];

function ComboboxGroupedFormDemo() {
  const [submitted, setSubmitted] = useState('Search by name or email, then submit the form.');

  return (
    <div className="w-full max-w-sm space-y-3">
      <form
        className="space-y-4 rounded-lg border border-border bg-card p-4 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const entries = [...new FormData(event.currentTarget)].map(
            ([key, val]) => `${key}=${String(val)}`,
          );
          setSubmitted(`Submitted: ${entries.join(' & ')}`);
        }}
        onReset={() => setSubmitted('Form reset to default owner.')}
      >
        <div className="grid gap-2">
          <Combobox<Owner>
            name="ownerId"
            required
            defaultValue={{ ...groups[0].members[0] }}
            itemToValue={(owner) => String(owner.id)}
            itemToLabel={(owner) => owner.name}
            isItemEqualToValue={(item, value) => item.id === value.id}
          >
            <ComboboxLabel>Project owner</ComboboxLabel>
            <div className="relative">
              <ComboboxInput placeholder="Search by name or email…" className="pe-16" />
              <div className="absolute inset-y-0 end-1 flex items-center">
                <ComboboxClear size="icon-xs" aria-label="Clear owner" />
                <ComboboxTrigger size="icon-xs" aria-label="Toggle owners" />
              </div>
            </div>
            <ComboboxContent mobileTitle="Project owner">
              <ComboboxEmpty>No matching owners.</ComboboxEmpty>
              <ComboboxList>
                {groups.map((group, index) => (
                  <Fragment key={group.label}>
                    {index > 0 && <ComboboxSeparator />}
                    <ComboboxGroup>
                      <ComboboxGroupLabel>{group.label}</ComboboxGroupLabel>
                      {group.members.map((owner) => (
                        <ComboboxItem
                          key={owner.id}
                          value={owner}
                          label={owner.name}
                          keywords={[owner.email, owner.team]}
                        >
                          <ComboboxItemIcon>
                            <UserIcon />
                          </ComboboxItemIcon>
                          <div className="min-w-0 flex-1">
                            <ComboboxItemText className="block">{owner.name}</ComboboxItemText>
                            <span className="block truncate text-xs text-muted-foreground">
                              {owner.email}
                            </span>
                          </div>
                          <ComboboxItemIndicator />
                        </ComboboxItem>
                      ))}
                    </ComboboxGroup>
                  </Fragment>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button type="reset" variant="outline" size="sm">
            Reset
          </Button>
          <Button type="submit" size="sm">
            Assign owner
          </Button>
        </div>
      </form>

      <p role="status" className="m-0 min-h-5 font-mono text-xs text-muted-foreground">
        {submitted}
      </p>
    </div>
  );
}

export { ComboboxGroupedFormDemo };
