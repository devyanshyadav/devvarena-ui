'use client';

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/library/alert-dialog';
import type { StandardControlSize } from '@/lib/surface-inset';

function AlertDialogDemo({ size = 'md' }: { size?: StandardControlSize }) {
  return (
    <AlertDialog pendingAnnouncement="Deleting project">
      <AlertDialogTrigger size={size} variant="destructive-soft">
        Delete project
      </AlertDialogTrigger>
      <AlertDialogBackdrop />
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete the project?</AlertDialogTitle>
          <AlertDialogDescription>
            The project and its drafts will be permanently removed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose value="cancel">Cancel</AlertDialogClose>
          <AlertDialogClose
            variant="destructive"
            value="confirm"
            action={() => new Promise<void>((resolve) => setTimeout(resolve, 1200))}
          >
            Delete project
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export { AlertDialogDemo };
