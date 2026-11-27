'use client';

import { Fragment, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  createDrawerController,
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/library/drawer';
import { Separator } from '@/components/library/separator';
import { FileDocumentIcon, LinkIcon, MailIcon, ShareIcon } from '@/components/library/soft-icons';

type SharedFile = {
  id: string;
  name: string;
  meta: string;
  uploading?: boolean;
};

const files: SharedFile[] = [
  { id: 'roadmap', name: 'Q4-Roadmap.pdf', meta: '2.4 MB' },
  { id: 'tokens', name: 'Tokens-v3.json', meta: '180 KB' },
  { id: 'reel', name: 'Launch-Reel.mp4', meta: 'Uploading…', uploading: true },
];

function DrawerSharedFilesDemo() {
  const [controller] = useState(() => createDrawerController<SharedFile, 'copy' | 'email'>());
  const [log, setLog] = useState('Share any file or open Q4-Roadmap.pdf programmatically.');

  return (
    <div className="w-full max-w-2xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">Project files</span>
        <Button
          size="xs"
          variant="outline"
          onClick={async () => {
            const result = await controller.open({ payload: files[0] });
            setLog(
              `Closed (${result.reason})${result.returnValue ? ` · action "${result.returnValue}"` : ''}.`,
            );
          }}
        >
          Share Q4-Roadmap.pdf
        </Button>
      </div>

      <ul className="m-0 flex list-none flex-col overflow-hidden rounded-lg border border-border bg-card p-0 shadow-sm sm:flex-row">
        {files.map((file, index) => (
          <Fragment key={file.id}>
            {index > 0 && (
              <li aria-hidden="true" className="flex shrink-0">
                <Separator className="sm:hidden" />
                <Separator orientation="vertical" className="hidden sm:block" />
              </li>
            )}
            <li className="flex min-w-0 flex-1 items-center justify-between gap-2.5 px-3.5 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <FileDocumentIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <div className="min-w-0">
                  <p className="m-0 truncate text-sm font-medium text-foreground">{file.name}</p>
                  <p className="m-0 mt-0.5 text-xs text-muted-foreground">{file.meta}</p>
                </div>
              </div>

              <DrawerTrigger
                controller={controller}
                payload={file}
                disabled={file.uploading}
                variant="ghost"
                size="icon-sm"
                aria-label={`Share ${file.name}`}
              >
                <ShareIcon aria-hidden="true" />
              </DrawerTrigger>
            </li>
          </Fragment>
        ))}
      </ul>

      <Drawer controller={controller} size="sm">
        <DrawerBackdrop />
        <DrawerContent<SharedFile>>
          {({ payload }) => (
            <>
              <DrawerHandle aria-label="Drag share sheet" />
              <DrawerHeader separator>
                <div className="flex items-center gap-2">
                  <DrawerTitle>Share {payload?.name ?? 'file'}</DrawerTitle>
                  {payload && (
                    <Badge size="xs" status="neutral" icon={null}>
                      {payload.meta}
                    </Badge>
                  )}
                </div>
                <DrawerClose />
                <DrawerDescription>
                  Choose how teammates receive access to this file.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody className="grid gap-2">
                <DrawerClose
                  variant="secondary"
                  value="copy"
                  className="justify-start"
                  onClick={() => setLog(`Copied share link for ${payload?.name}.`)}
                >
                  <LinkIcon aria-hidden="true" />
                  Copy share link
                </DrawerClose>
                <DrawerClose
                  variant="secondary"
                  value="email"
                  className="justify-start"
                  onClick={() => setLog(`Sent email invite for ${payload?.name}.`)}
                >
                  <MailIcon aria-hidden="true" />
                  Send email invite
                </DrawerClose>
              </DrawerBody>
              <DrawerFooter>
                <DrawerClose variant="outline" size="sm">
                  Cancel
                </DrawerClose>
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>

      <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
        {log}
      </p>
    </div>
  );
}

export { DrawerSharedFilesDemo };
