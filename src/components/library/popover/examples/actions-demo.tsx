'use client';

import { useState } from 'react';
import { DvCopy, DvFile, DvLink, DvPlus, DvStar } from '@/components/library/dv-icons';
import {
  Popover,
  PopoverAction,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverList,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import { Separator } from '@/components/library/separator';

function PopoverActionsDemo() {
  const [action, setAction] = useState('');
  const [open, setOpen] = useState(false);
  const selectAction = (label: string) => {
    setAction(label);
    setOpen(false);
  };
  return (
    <div className="flex flex-col items-center gap-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger>
          <DvPlus aria-hidden="true" /> Quick actions
        </PopoverTrigger>
        <PopoverContent side="top" className="w-72">
          <PopoverHeader>
            <PopoverTitle className="flex items-center gap-2.5">
              <DvPlus aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
              Build your workspace
            </PopoverTitle>
            <PopoverClose aria-label="Close quick actions" />
            <PopoverDescription>Choose what you want to add next.</PopoverDescription>
          </PopoverHeader>
          <PopoverBody>
            <PopoverList>
              <PopoverAction onClick={() => selectAction('New document selected')}>
                <DvFile aria-hidden="true" /> New document
              </PopoverAction>
              <PopoverAction onClick={() => selectAction('Link attachment selected')}>
                <DvLink aria-hidden="true" /> Attach a link
              </PopoverAction>
              <Separator className="my-1" />
              <PopoverAction onClick={() => selectAction('Template browser selected')}>
                <DvCopy aria-hidden="true" /> Start from a template
              </PopoverAction>
              <PopoverAction disabled>
                <DvStar aria-hidden="true" /> Shared templates{' '}
                <span className="ms-auto text-xs text-muted-foreground">Soon</span>
              </PopoverAction>
            </PopoverList>
          </PopoverBody>
        </PopoverContent>
      </Popover>
      <p role="status" className="max-w-xs text-center text-xs text-muted-foreground">
        {action || 'Select an action to preview its intent. No workspace data is changed.'}
      </p>
    </div>
  );
}

export { PopoverActionsDemo };
