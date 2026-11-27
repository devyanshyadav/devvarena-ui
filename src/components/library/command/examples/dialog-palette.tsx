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
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from '@/components/library/dialog';
import {
  FileDocumentIcon,
  FolderIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from '@/components/library/soft-icons';

function CommandDialogPaletteDemo() {
  const [open, setOpen] = useState(false);
  const [destination, setDestination] = useState('Press the button or ⌘K to open the palette.');

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          shortcut="mod+k"
          variant="outline"
          className="w-full max-w-xs justify-start text-muted-foreground"
        >
          <SearchIcon aria-hidden="true" />
          <span className="flex-1 text-start font-normal">Search workspace…</span>
          <DialogShortcut className="ms-auto inline-flex min-h-6 min-w-6 items-center justify-center rounded-lg border border-border/60 bg-muted/60 px-1.5 font-sans text-xs text-muted-foreground" />
        </DialogTrigger>
        <DialogContent size="md" showClose={false}>
          <DialogTitle className="sr-only">Workspace command palette</DialogTitle>
          <DialogBody className="p-2">
            <Command
              onAction={(value) => {
                setDestination(`Opened "${value}".`);
                setOpen(false);
              }}
            >
              <div className="flex items-center gap-1.5">
                <CommandInput
                  variant="outline"
                  aria-label="Search workspace commands"
                  placeholder="Jump to a page or run an action…"
                  className="flex-1 pr-8"
                />
                <DialogClose
                  variant="ghost"
                  size="icon-sm"
                  className={'absolute right-4'}
                  aria-label="Close palette"
                />
              </div>
              <CommandEmpty>No commands match your search.</CommandEmpty>
              <CommandList>
                <CommandGroup>
                  <CommandGroupLabel>Quick create</CommandGroupLabel>
                  <CommandItem value="New document" shortcut="mod+n">
                    <CommandItemIcon>
                      <PlusIcon />
                    </CommandItemIcon>
                    <CommandItemText>New document</CommandItemText>
                    <CommandShortcut shortcut="mod+n" />
                  </CommandItem>
                  <CommandItem value="New project">
                    <CommandItemIcon>
                      <FolderIcon />
                    </CommandItemIcon>
                    <CommandItemText>New project</CommandItemText>
                  </CommandItem>
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup>
                  <CommandGroupLabel>Workspace</CommandGroupLabel>
                  <CommandItem value="Q4 Launch Spec">
                    <CommandItemIcon>
                      <FileDocumentIcon />
                    </CommandItemIcon>
                    <CommandItemText>Q4 Launch Spec</CommandItemText>
                  </CommandItem>
                  <CommandItem value="Team directory">
                    <CommandItemIcon>
                      <UsersIcon />
                    </CommandItemIcon>
                    <CommandItemText>Team directory</CommandItemText>
                  </CommandItem>
                  <CommandItem value="Settings">
                    <CommandItemIcon>
                      <SettingsIcon />
                    </CommandItemIcon>
                    <CommandItemText>Settings</CommandItemText>
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </DialogBody>
        </DialogContent>
      </Dialog>

      <p role="status" className="m-0 min-h-5 text-center text-xs text-muted-foreground">
        {destination}
      </p>
    </div>
  );
}

export { CommandDialogPaletteDemo };
