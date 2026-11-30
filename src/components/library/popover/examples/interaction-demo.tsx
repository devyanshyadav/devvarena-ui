'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Checkbox } from '@/components/library/checkbox';
import { DvSliders } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
// #region imports
import { Label } from '@/components/library/label';
import {
  createPopoverController,
  Popover,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';

// #endregion imports

// #region editor
function PopoverEditorDemo({ sheet = false }: { sheet?: boolean }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Product updates');
  const [draft, setDraft] = useState(name);
  const [notice, setNotice] = useState('');
  const editing = draft !== name;

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(name);
        setNotice('');
        setOpen(next);
      }}
      modal
      presentation={sheet ? 'sheet' : 'auto'}
      dismissible={!editing}
      onDismissAttempt={() => setNotice('Save or cancel your changes before closing.')}
    >
      <PopoverTrigger>{sheet ? 'Edit in sheet' : 'Rename list'}</PopoverTrigger>
      <PopoverContent initialFocus="input" finalFocus="trigger" className="w-80">
        <PopoverHeader>
          <PopoverTitle>{sheet ? 'Edit list name' : 'Rename list'}</PopoverTitle>
          <PopoverDescription>Choose the name shown in your workspace.</PopoverDescription>
        </PopoverHeader>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setName(draft.trim());
            setOpen(false);
          }}
        >
          <Input
            aria-label="List name"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            required
          />
          {notice && (
            <p role="status" className="text-xs text-muted-foreground">
              {notice}
            </p>
          )}
          <PopoverFooter>
            <PopoverClose variant="outline" size="sm">
              Cancel
            </PopoverClose>
            <Button type="submit" size="sm" disabled={!draft.trim()}>
              Save name
            </Button>
          </PopoverFooter>
        </form>
      </PopoverContent>
    </Popover>
  );
}
// #endregion editor

// #region shortcut
function PopoverShortcutDemo() {
  return (
    <Popover openOnHover delay={250} closeDelay={180} presentation="popover">
      <PopoverTrigger shortcut="mod+shift+u">
        Workspace help <PopoverShortcut />
      </PopoverTrigger>
      <PopoverContent render={<section />} align="start" sideOffset={8} alignOffset={4}>
        <PopoverHeader>
          <PopoverTitle>Workspace help</PopoverTitle>
          <PopoverDescription>
            Workspace settings apply to every project in this workspace.
          </PopoverDescription>
        </PopoverHeader>
        <PopoverFooter>
          <PopoverClose variant="ghost" size="sm">
            Got it
          </PopoverClose>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  );
}
// #endregion shortcut

// #region shared
const projects = [
  { name: 'Roadmap', detail: 'Track releases and upcoming milestones.' },
  { name: 'Design system', detail: 'Browse shared tokens and component patterns.' },
];

function PopoverSharedDemo() {
  const [controller] = useState(() => createPopoverController<(typeof projects)[number]>());
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2" ref={setContainer}>
      {projects.map((project) => (
        <PopoverTrigger key={project.name} controller={controller} payload={project}>
          {project.name}
        </PopoverTrigger>
      ))}

      <Popover openOnHover controller={controller} container={container}>
        <PopoverContent<(typeof projects)[number]> align="start" className="w-64" keepMounted>
          {({ payload }) => (
            <>
              <PopoverHeader>
                <PopoverTitle>{payload?.name ?? 'Project details'}</PopoverTitle>
                <PopoverDescription>{payload?.detail}</PopoverDescription>
              </PopoverHeader>
              <PopoverFooter>
                <PopoverClose variant="ghost" size="sm">
                  Done
                </PopoverClose>
              </PopoverFooter>
            </>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}
// #endregion shared

// #region anchor
const filterKinds = [
  { id: 'docs', label: 'Documents', defaultChecked: true },
  { id: 'images', label: 'Images', defaultChecked: false },
  { id: 'shared', label: 'Shared with me', defaultChecked: true },
];

function PopoverAnchorDemo() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <Input
        ref={setAnchor}
        type="search"
        placeholder="Search files…"
        aria-label="Search files"
        containerProps={{ className: 'flex-1' }}
      />
      <Popover>
        <PopoverTrigger variant="outline" size="icon-md" aria-label="Search filters">
          <DvSliders aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent anchor={anchor} align="start" sideOffset={8} className="w-(--anchor-width)">
          <PopoverHeader>
            <PopoverTitle>Filters</PopoverTitle>
            <PopoverClose aria-label="Close filters" />
            <PopoverDescription>Show only these kinds of files.</PopoverDescription>
          </PopoverHeader>
          <PopoverBody className="flex flex-col gap-2.5">
            {filterKinds.map((kind) => (
              <Label key={kind.id} htmlFor={kind.id} className="flex items-center gap-2.5 text-sm">
                <Checkbox id={kind.id} defaultChecked={kind.defaultChecked} />
                <span>{kind.label}</span>
              </Label>
            ))}
          </PopoverBody>
        </PopoverContent>
      </Popover>
    </div>
  );
}

// #endregion anchor

export { PopoverAnchorDemo, PopoverEditorDemo, PopoverSharedDemo, PopoverShortcutDemo };
