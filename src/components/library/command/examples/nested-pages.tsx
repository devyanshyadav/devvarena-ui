'use client';

import { useState } from 'react';
import { Badge } from '@/components/library/badge';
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
  CommandPage,
  CommandSeparator,
  createCommandController,
} from '@/components/library/command';
import {
  ArrowLeftIcon,
  CaretRightIcon,
  MoonIcon,
  SunIcon,
  UsersIcon,
} from '@/components/library/soft-icons';

const themes = [
  { value: 'light', label: 'Light', icon: SunIcon },
  { value: 'dark', label: 'Dark', icon: MoonIcon },
  { value: 'system', label: 'System', icon: MoonIcon },
];

const teams = [
  { value: 'design', label: 'Design Systems' },
  { value: 'platform', label: 'Platform Engineering' },
  { value: 'growth', label: 'Product Growth' },
];

function CommandNestedPagesDemo() {
  const [controller] = useState(() => createCommandController());
  const [pages, setPages] = useState<string[]>([]);
  const [status, setStatus] = useState(
    'Choose a nested page, or press Backspace when empty to go back.',
  );

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="rounded-lg border border-border bg-card p-2 shadow-sm">
        <Command
          controller={controller}
          pages={pages}
          onPagesChange={setPages}
          onAction={(value) => {
            if (value === 'back') {
              controller.pop();
              return;
            }
            setStatus(`Selected "${value}" from ${pages[pages.length - 1] ?? 'root'}.`);
            setPages([]);
          }}
        >
          {pages.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 px-1 pt-0.5">
              <Badge size="xs" status="neutral" icon={null}>
                Commands
              </Badge>
              {pages.map((page) => (
                <Badge key={page} size="xs" status="info" icon={null}>
                  {page}
                </Badge>
              ))}
            </div>
          )}

          <CommandInput
            variant="outline"
            aria-label="Search nested commands"
            placeholder={
              pages.length
                ? 'Filter options… (Backspace to go back)'
                : 'Change theme or switch team…'
            }
          />
          <CommandEmpty>No options found.</CommandEmpty>
          <CommandList>
            <CommandPage>
              <CommandGroup>
                <CommandGroupLabel>Preferences</CommandGroupLabel>
                <CommandItem value="theme" page="theme">
                  <CommandItemIcon>
                    <MoonIcon />
                  </CommandItemIcon>
                  <CommandItemText>Change theme…</CommandItemText>
                  <CaretRightIcon
                    aria-hidden="true"
                    className="ms-auto size-3.5 text-muted-foreground rtl:rotate-180"
                  />
                </CommandItem>
                <CommandItem value="teams" page="teams">
                  <CommandItemIcon>
                    <UsersIcon />
                  </CommandItemIcon>
                  <CommandItemText>Switch team…</CommandItemText>
                  <CaretRightIcon
                    aria-hidden="true"
                    className="ms-auto size-3.5 text-muted-foreground rtl:rotate-180"
                  />
                </CommandItem>
              </CommandGroup>
            </CommandPage>

            <CommandPage value="theme">
              <CommandGroup>
                <CommandGroupLabel>Theme</CommandGroupLabel>
                {themes.map((theme) => (
                  <CommandItem key={theme.value} value={`Theme: ${theme.label}`}>
                    <CommandItemIcon>
                      <theme.icon />
                    </CommandItemIcon>
                    <CommandItemText>{theme.label}</CommandItemText>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandPage>

            <CommandPage value="teams">
              <CommandGroup>
                <CommandGroupLabel>Teams</CommandGroupLabel>
                {teams.map((team) => (
                  <CommandItem key={team.value} value={`Team: ${team.label}`}>
                    <CommandItemIcon>
                      <UsersIcon />
                    </CommandItemIcon>
                    <CommandItemText>{team.label}</CommandItemText>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandPage>

            {pages.length > 0 && (
              <>
                <CommandSeparator />
                <CommandItem value="back">
                  <CommandItemIcon mirror>
                    <ArrowLeftIcon />
                  </CommandItemIcon>
                  <CommandItemText>Go back</CommandItemText>
                </CommandItem>
              </>
            )}
          </CommandList>
        </Command>
      </div>

      <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { CommandNestedPagesDemo };
