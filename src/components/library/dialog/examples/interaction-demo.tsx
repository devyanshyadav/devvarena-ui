'use client';

// #region imports
import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  createDialogController,
  Dialog,
  DialogBackdrop,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from '@/components/library/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';

// #endregion imports

// #region nested
function DialogNestedDemo() {
  const [notice, setNotice] = useState('');

  return (
    <Dialog
      dismissible={false}
      onOpenChange={(open) => {
        if (open) setNotice('');
      }}
      onDismissAttempt={() => setNotice('Use Cancel to leave without publishing.')}
      pendingAnnouncement="Publishing changes"
    >
      <DialogTrigger variant="outline" shortcut="mod+shift+j">
        Review changes <DialogShortcut />
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent showClose={false}>
        <DialogHeader>
          <DialogTitle>Review project changes</DialogTitle>
          <DialogDescription>Preview what your workspace will see.</DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-3">
          <Dialog>
            <DialogTrigger variant="outline" size="sm">
              Open preview
            </DialogTrigger>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle>Publication preview</DialogTitle>
                <DialogDescription>
                  The new project summary will appear on the workspace home page.
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          {notice && (
            <p role="status" className="text-sm text-muted-foreground">
              {notice}
            </p>
          )}
        </DialogBody>
        <DialogFooter>
          <DialogClose variant="ghost" size="md">
            Cancel
          </DialogClose>
          <DialogClose
            variant="primary"
            size="md"
            action={() => new Promise<void>((resolve) => setTimeout(resolve, 1300))}
            className="data-pending:cursor-progress data-pending:opacity-60"
          >
            Publish changes
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
// #endregion nested

// #region shared
const projects = [
  { name: 'Roadmap', description: 'Release milestones and timelines.' },
  { name: 'Design system', description: 'Shared components and design tokens.' },
];

function DialogSharedDemo() {
  const [controller] = useState(() => createDialogController<(typeof projects)[number]>());

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {projects.map((project) => (
        <DialogTrigger
          key={project.name}
          controller={controller}
          payload={project}
          variant="outline"
        >
          {project.name}
        </DialogTrigger>
      ))}
      <Button
        variant="ghost"
        onClick={() => {
          void controller.open({ payload: projects[0] });
        }}
      >
        Open from code
      </Button>
      <Dialog controller={controller} presentation="sheet">
        <DialogContent<(typeof projects)[number]> render={<section />}>
          {({ payload }) => (
            <DialogHeader>
              <DialogTitle>{payload?.name ?? 'Project details'}</DialogTitle>
              <DialogDescription>{payload?.description}</DialogDescription>
            </DialogHeader>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
// #endregion shared

// #region menu
function DialogFromMenuDemo() {
  const [controller] = useState(() => createDialogController());

  return (
    <>
      <DropdownMenu presentation="popover">
        <DropdownMenuTrigger variant="outline">File actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem
            onSelect={() => {
              void controller.open();
            }}
          >
            View details
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog controller={controller}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>File details</DialogTitle>
            <DialogDescription>Quarterly report · PDF · 288 KB</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose variant="outline" size="md">
              Done
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
// #endregion menu

// #region nonmodal
function DialogNonModalDemo() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Dialog modal={false}>
        <DialogTrigger variant="outline">Open notes</DialogTrigger>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Workspace notes</DialogTitle>
            <DialogDescription>
              You can still interact with the page while these notes are open.
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="max-h-40 space-y-3">
            {[
              'Review the release checklist.',
              'Ask the team to verify the updated copy.',
              'Publish the changelog when the release is live.',
              'Share the release notes with support.',
            ].map((note) => (
              <p key={note}>{note}</p>
            ))}
          </DialogBody>
        </DialogContent>
      </Dialog>
      <Button variant="ghost" onClick={() => setCount(count + 1)}>
        Page clicks: {count}
      </Button>
    </div>
  );
}

// #endregion nonmodal

export { DialogFromMenuDemo, DialogNestedDemo, DialogNonModalDemo, DialogSharedDemo };
