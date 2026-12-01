'use client';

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

function DialogFullscreenDemo() {
  return (
    <Dialog fullscreen>
      <DialogTrigger variant="outline">Open fullscreen dialog</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Release checklist</DialogTitle>
          <DialogDescription>
            Review deployment checks in a full-viewport takeover without leaving the page.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="grid gap-3 text-sm text-muted-foreground">
            <p>All environment variables, migrations, and preview builds are verified.</p>
            <p>
              Use <code>fullscreen</code> on <code>Dialog</code> or <code>DialogContent</code> for
              focused editors, media previews, or multi-step reviews.
            </p>
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose size={"md"} variant="ghost">Cancel</DialogClose>
          <DialogClose size={"md"} variant='primary'>Confirm release</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export { DialogFullscreenDemo };
