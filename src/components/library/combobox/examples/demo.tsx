'use client';

import { useState } from 'react';
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from '@/components/library/combobox';
import { UserIcon } from '@/components/library/soft-icons';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

const teammates = [
  { value: 'hollis', label: 'Hollis Grant', role: 'Staff Engineer' },
  { value: 'ines', label: 'Inès Moreau', role: 'Design Lead' },
  { value: 'kofi', label: 'Kofi Mensah', role: 'Platform Manager' },
  { value: 'wren', label: 'Wren Takahashi', role: 'Product Designer' },
  { value: 'tomasz', label: 'Tomasz Wójcik', role: 'Out of office', disabled: true },
];

function ComboboxDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Combobox size" size={size} onSizeChange={setSize}>
      <div className="grid w-full max-w-xs gap-2">
        <Combobox size={size} name="assignee" defaultValue="ines" autoHighlight>
          <ComboboxLabel>Assignee</ComboboxLabel>
          <div className="relative">
            <ComboboxInput placeholder="Search teammates…" className="pe-16" />
            <div className="absolute inset-y-0 end-1 flex items-center">
              <ComboboxClear size="icon-xs" aria-label="Clear assignee" />
              <ComboboxTrigger size="icon-xs" aria-label="Toggle teammates" />
            </div>
          </div>
          <ComboboxContent mobileTitle="Assign teammate">
            <ComboboxEmpty>No teammates found.</ComboboxEmpty>
            <ComboboxList>
              {teammates.map((person) => (
                <ComboboxItem
                  key={person.value}
                  value={person.value}
                  label={person.label}
                  disabled={person.disabled}
                >
                  <ComboboxItemIcon>
                    <UserIcon />
                  </ComboboxItemIcon>
                  <ComboboxItemText>{person.label}</ComboboxItemText>
                  <span className="text-xs text-muted-foreground">{person.role}</span>
                  <ComboboxItemIndicator />
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </ExampleSizeLayout>
  );
}

export { ComboboxDemo };
