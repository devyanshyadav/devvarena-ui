'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/library/dialog';
import { Input } from '@/components/library/input';
import { TrashIcon, WarningIcon } from '@/components/library/soft-icons';

function DialogDestructiveDemo() {
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);

  const targetName = 'production-cluster-01';
  const isConfirmed = confirmText.trim() === targetName;

  const handleDelete = () => {
    if (!isConfirmed) return;
    setDeleting(true);
    setTimeout(() => {
      setDeleting(false);
      setOpen(false);
      setConfirmText('');
    }, 700);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger variant="destructive-soft">
        <TrashIcon aria-hidden="true" />
        Delete cluster
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-destructive/10 text-destructive">
              <WarningIcon aria-hidden="true" className="size-4" />
            </span>
            <DialogTitle>Delete cluster instance</DialogTitle>
          </div>
          <DialogDescription>
            This action cannot be undone. All active containers, volumes, and DNS records will be
            terminated immediately.
          </DialogDescription>
        </DialogHeader>

        <DialogBody className="space-y-3">
          <p className="text-xs text-muted-foreground">
            Please type{' '}
            <strong className="font-semibold text-foreground select-all">{targetName}</strong> to
            confirm.
          </p>
          <Input
            placeholder={targetName}
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            autoComplete="off"
            spellCheck="false"
          />
        </DialogBody>

        <DialogFooter>
          <DialogClose
            render={
              <Button type="button" variant="ghost">
                Keep cluster
              </Button>
            }
          />
          <Button
            type="button"
            variant="destructive"
            disabled={!isConfirmed}
            loading={deleting}
            onClick={handleDelete}
          >
            Permanently delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export { DialogDestructiveDemo };
