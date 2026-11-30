'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import { DvCaretDown } from '@/components/library/dv-icons';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';

const actions = [
  { id: 'merge', label: 'Create a merge commit' },
  { id: 'squash', label: 'Squash and merge' },
  { id: 'rebase', label: 'Rebase and merge' },
] as const;

export function InputGroupSplitActionDemo() {
  const [selected, setSelected] = useState<(typeof actions)[number]>(actions[1]);
  const [status, setStatus] = useState('');

  return (
    <div className="flex flex-col items-start gap-2">
      <InputGroup aria-label="Pull request merge actions" className="w-fit">
        <InputGroupItem>
          <Button
            type="button"
            variant="primary"
            onClick={() => setStatus(`Ran “${selected.label}”`)}
          >
            {selected.label}
          </Button>
        </InputGroupItem>
        <InputGroupItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              variant="primary"
              size="icon-md"
              aria-label="Choose merge strategy"
            >
              <DvCaretDown aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {actions.map((action) => (
                <DropdownMenuItem key={action.id} onSelect={() => setSelected(action)}>
                  {action.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupItem>
      </InputGroup>
      {status && (
        <p role="status" className="text-xs text-muted-foreground">
          {status}
        </p>
      )}
    </div>
  );
}
