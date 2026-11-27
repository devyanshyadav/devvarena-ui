'use client';

import { useState } from 'react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/library/command';
import {
  CreditCardIcon,
  FolderIcon,
  RocketIcon,
  SettingsIcon,
  TrashIcon,
  UsersIcon,
} from '@/components/library/soft-icons';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function CommandDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  const [lastRun, setLastRun] = useState(
    'Type to filter commands or try keywords like "invoices".',
  );

  return (
    <ExampleSizeLayout label="Command size" size={size} onSizeChange={setSize}>
      <div className="w-full max-w-md space-y-3">
        <div className="rounded-lg border border-border bg-card p-2 shadow-sm">
          <Command size={size} onAction={(value) => setLastRun(`Ran "${value}".`)}>
            <CommandInput
              variant="outline"
              aria-label="Search workspace commands"
              placeholder="Search commands, pages, or keywords…"
            />
            <CommandEmpty>No matching commands.</CommandEmpty>
            <CommandList>
              <CommandGroup>
                <CommandGroupLabel>Navigate</CommandGroupLabel>
                <CommandItem value="Projects" keywords={['repos', 'boards']} shortcut="mod+p">
                  <CommandItemIcon>
                    <FolderIcon />
                  </CommandItemIcon>
                  <CommandItemText>Projects</CommandItemText>
                  <CommandShortcut shortcut="mod+p" />
                </CommandItem>
                <CommandItem value="Team members" keywords={['people', 'invite', 'roles']}>
                  <CommandItemIcon>
                    <UsersIcon />
                  </CommandItemIcon>
                  <CommandItemText>Team members</CommandItemText>
                </CommandItem>
                <CommandItem value="Billing & invoices" keywords={['invoices', 'plan', 'card']}>
                  <CommandItemIcon>
                    <CreditCardIcon />
                  </CommandItemIcon>
                  <CommandItemText>Billing & invoices</CommandItemText>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup>
                <CommandGroupLabel>Actions</CommandGroupLabel>
                <CommandItem value="Deploy production" keywords={['ship', 'release']}>
                  <CommandItemIcon>
                    <RocketIcon />
                  </CommandItemIcon>
                  <CommandItemText>Deploy production</CommandItemText>
                  <CommandShortcut shortcut="mod+shift+d" />
                </CommandItem>
                <CommandItem value="Workspace settings" keywords={['preferences', 'config']}>
                  <CommandItemIcon>
                    <SettingsIcon />
                  </CommandItemIcon>
                  <CommandItemText>Workspace settings</CommandItemText>
                </CommandItem>
                <CommandItem value="Delete workspace" disabled>
                  <CommandItemIcon>
                    <TrashIcon />
                  </CommandItemIcon>
                  <CommandItemText>Delete workspace</CommandItemText>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
        <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
          {lastRun}
        </p>
      </div>
    </ExampleSizeLayout>
  );
}

export { CommandDemo };
