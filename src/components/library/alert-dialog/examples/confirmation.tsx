'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  createConfirm,
} from '@/components/library/alert-dialog';
import { Button } from '@/components/library/button';

function AlertDialogConfirmationDemo() {
  const [ask] = useState(() => createConfirm<{ name: string }>());
  const [archived, setArchived] = useState(false);

  return (
    <div className="grid justify-items-center gap-3">
      <Button
        variant="outline"
        onClick={async () => {
          if (await ask({ name: 'Spring launch' })) setArchived(true);
        }}
        disabled={archived}
      >
        Archive launch
      </Button>
      {archived && (
        <p role="status" className="text-sm">
          Spring launch was archived.
        </p>
      )}
      <AlertDialog controller={ask.controller}>
        <AlertDialogBackdrop />
        <AlertDialogContent<{ name: string }>>
          {({ payload }) => (
            <>
              <AlertDialogHeader>
                <AlertDialogTitle>Archive {payload?.name ?? 'this project'}?</AlertDialogTitle>
                <AlertDialogDescription>
                  You can restore it from the archive later.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogClose value="cancel">Cancel</AlertDialogClose>
                <AlertDialogClose value="confirm" variant="primary">
                  Archive project
                </AlertDialogClose>
              </AlertDialogFooter>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export { AlertDialogConfirmationDemo };
