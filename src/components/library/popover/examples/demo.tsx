'use client';

import { buttonVariants } from '@/components/library/button';
import { DvBookmark, DvExternalLink } from '@/components/library/dv-icons';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger>
        <DvBookmark aria-hidden="true" /> About variables
      </PopoverTrigger>
      <PopoverContent side="top" className="w-72">
        <PopoverHeader>
          <PopoverTitle className="flex items-center gap-2.5">
            <DvBookmark aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
            Keep a value for later
          </PopoverTitle>
          <PopoverClose aria-label="Close variable help" />
          <PopoverDescription>
            Variables give a value a name, so you can reuse it without repeating yourself.
          </PopoverDescription>
        </PopoverHeader>
        <PopoverFooter>
          <a href="/docs" className={buttonVariants({ size: 'sm', className: 'w-full' })}>
            Explore the documentation <DvExternalLink aria-hidden="true" />
          </a>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  );
}

export { PopoverDemo };
