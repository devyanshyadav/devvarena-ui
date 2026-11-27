'use client';

import { useRef, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  Popover,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { StickyNoteIcon } from '@/components/library/soft-icons';
import { Textarea } from '@/components/library/textarea';

type ModalMode = 'false' | 'trap-focus' | 'true';

const modalModes: { value: ModalMode; label: string }[] = [
  { value: 'false', label: 'Non-modal' },
  { value: 'trap-focus', label: 'Trap focus' },
  { value: 'true', label: 'Modal' },
];

function PopoverDraftComposerDemo() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>('trap-focus');
  const [note, setNote] = useState('');
  const [asking, setAsking] = useState(false);
  const [status, setStatus] = useState('Type a note, then try Escape or clicking outside.');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const modal = mode === 'true' ? true : mode === 'false' ? false : 'trap-focus';
  const hasDraft = note.trim().length > 0;

  const resetAndClose = () => {
    setOpen(false);
    setNote('');
    setAsking(false);
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Select
          size="sm"
          items={modalModes}
          value={mode}
          onValueChange={(next) => next && setMode(next as ModalMode)}
        >
          <SelectTrigger aria-label="Popover modal mode" className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {modalModes.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Popover
          size="sm"
          open={open}
          modal={modal}
          dismissible={!hasDraft}
          onOpenChange={(next, details) => {
            if (next) {
              setOpen(true);
              setAsking(false);
            } else {
              resetAndClose();
              setStatus(`Closed (${details.reason}).`);
            }
          }}
          onDismissAttempt={(details) => {
            setAsking(true);
            setStatus(`Kept open on ${details.reason} because of unsaved draft.`);
          }}
        >
          <PopoverTrigger>
            <StickyNoteIcon aria-hidden="true" />
            Add note
            {hasDraft && (
              <Badge size="xs" status="warning" icon={null}>
                Draft
              </Badge>
            )}
          </PopoverTrigger>
          <PopoverContent
            arrow
            initialFocus="textarea"
            finalFocus="trigger"
            mobileTitle="Add a note"
            className="w-80"
          >
            <PopoverHeader>
              <PopoverTitle>Release note</PopoverTitle>
              <PopoverClose aria-label="Close note composer" />
              <PopoverDescription>
                Unsaved text blocks Escape and outside clicks until you confirm.
              </PopoverDescription>
            </PopoverHeader>
            <PopoverBody className="space-y-3">
              <Textarea
                ref={textareaRef}
                rows={3}
                value={note}
                onChange={(event) => {
                  setNote(event.currentTarget.value);
                  if (asking && !event.currentTarget.value.trim()) setAsking(false);
                }}
                placeholder="Call out breaking changes or rollout steps…"
                aria-label="Release note"
              />
              {asking && (
                <div
                  role="alert"
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2 text-xs"
                >
                  <span className="font-medium text-foreground">Discard draft?</span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      size="xs"
                      variant="ghost"
                      onClick={() => {
                        setAsking(false);
                        textareaRef.current?.focus();
                      }}
                    >
                      Keep editing
                    </Button>
                    <Button
                      size="xs"
                      variant="destructive"
                      onClick={() => {
                        setStatus('Discarded unsaved note.');
                        resetAndClose();
                      }}
                    >
                      Discard
                    </Button>
                  </div>
                </div>
              )}
            </PopoverBody>
            <PopoverFooter className="justify-end">
              <PopoverClose variant="outline" size="sm">
                Cancel
              </PopoverClose>
              <Button
                size="sm"
                disabled={!hasDraft}
                onClick={() => {
                  setStatus(`Saved note: "${note.trim()}"`);
                  resetAndClose();
                }}
              >
                Save note
              </Button>
            </PopoverFooter>
          </PopoverContent>
        </Popover>
      </div>

      <p role="status" className="m-0 min-h-5 text-center text-xs text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { PopoverDraftComposerDemo };
