'use client';

import { Fragment, useId, useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerOutlet,
  DrawerShortcut,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/library/drawer';
import { DvPencil } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import { Separator } from '@/components/library/separator';
import { Textarea } from '@/components/library/textarea';

const messages = [
  { from: 'Inès Moreau', text: 'The proofs are back from the printer.' },
  { from: 'Kofi Mensah', text: 'Pushed the fix for the release build.' },
  { from: 'Wren Takahashi', text: 'Can you review the launch checklist?' },
];

function DrawerOutletComposeDemo() {
  const fieldId = useId();
  const [open, setOpen] = useState(false);
  const [recipient, setRecipient] = useState('Design team');
  const [body, setBody] = useState('');
  const [asking, setAsking] = useState(false);
  const [status, setStatus] = useState('Drag the sheet or type a draft and press Escape.');

  const hasDraft = body.trim().length > 0;

  function closeAndReset(nextStatus: string) {
    setOpen(false);
    setBody('');
    setAsking(false);
    setStatus(nextStatus);
  }

  return (
    <div className="w-full max-w-md space-y-3">
      <Drawer
        open={open}
        dismissible={!hasDraft}
        onOpenChange={(next, details) => {
          if (next) {
            setOpen(true);
            setAsking(false);
          } else {
            closeAndReset(`Closed (${details.reason}).`);
          }
        }}
        onDismissAttempt={(details) => {
          setAsking(true);
          setStatus(`Refused ${details.reason} because you have an unsaved message.`);
        }}
      >
        <DrawerOutlet
          keyframes={{ scale: [1, 0.95] }}
          className="overflow-hidden rounded-lg border border-border bg-card shadow-sm"
        >
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
            <span className="text-sm font-semibold text-foreground">Team inbox</span>
            <DrawerTrigger size="xs" variant="primary" shortcut="mod+shift+m">
              <DvPencil aria-hidden="true" />
              Compose
              <DrawerShortcut className="border-primary-foreground/25 bg-primary-foreground/15 text-primary-foreground" />
            </DrawerTrigger>
          </div>
          <Separator />
          <ul className="m-0 list-none p-0">
            {messages.map((item, index) => (
              <Fragment key={item.from}>
                {index > 0 && (
                  <li aria-hidden="true">
                    <Separator />
                  </li>
                )}
                <li className="px-3.5 py-2.5">
                  <p className="m-0 text-sm font-medium text-foreground">{item.from}</p>
                  <p className="m-0 mt-0.5 truncate text-xs text-muted-foreground">{item.text}</p>
                </li>
              </Fragment>
            ))}
          </ul>
        </DrawerOutlet>

        <DrawerBackdrop />
        <DrawerContent>
          <DrawerHandle aria-label="Drag compose sheet" />
          <DrawerHeader separator>
            <DrawerTitle>New message</DrawerTitle>
            <DrawerClose />
            <DrawerDescription>
              The inbox behind scales and rounds as you drag this sheet.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody className="space-y-3">
            <div className="relative grid w-full min-w-0 gap-2">
              <Label htmlFor={`${fieldId}-1`}>{'To'}</Label>
              <Input
                id={`${fieldId}-1`}
                value={recipient}
                onChange={(event) => setRecipient(event.currentTarget.value)}
              />
            </div>
            <div className="relative grid w-full min-w-0 gap-2">
              <Label htmlFor={`${fieldId}-2`}>{'Message'}</Label>
              <Textarea
                id={`${fieldId}-2`}
                rows={3}
                value={body}
                onChange={(event) => {
                  setBody(event.currentTarget.value);
                  if (asking && !event.currentTarget.value.trim()) setAsking(false);
                }}
                placeholder="Write a quick update…"
              />
            </div>
            {asking && (
              <div
                role="alert"
                className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2 text-xs"
              >
                <span className="font-medium text-foreground">Discard unsaved message?</span>
                <div className="flex items-center gap-1.5">
                  <Button size="xs" variant="ghost" onClick={() => setAsking(false)}>
                    Keep editing
                  </Button>
                  <Button
                    size="xs"
                    variant="destructive"
                    onClick={() => closeAndReset('Draft discarded.')}
                  >
                    Discard
                  </Button>
                </div>
              </div>
            )}
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose variant="outline" size="sm">
              Cancel
            </DrawerClose>
            <Button
              size="sm"
              disabled={!hasDraft}
              onClick={() => closeAndReset(`Sent message to ${recipient}.`)}
            >
              Send message
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { DrawerOutletComposeDemo };
