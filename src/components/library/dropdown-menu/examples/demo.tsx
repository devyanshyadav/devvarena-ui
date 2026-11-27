'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import {
  CaretDownIcon,
  CopyIcon,
  DownloadIcon,
  PencilIcon,
  ShareIcon,
  TrashIcon,
} from '@/components/library/soft-icons';

function DropdownMenuDemo() {
  const [action, setAction] = useState('');
  return (
    <div className="flex flex-col items-center gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger>
          Project actions <CaretDownIcon aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Workspace project</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => setAction('Rename requested')}>
              <PencilIcon aria-hidden="true" /> Rename
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setAction('Duplicate requested')}>
              <CopyIcon aria-hidden="true" /> Duplicate
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <DownloadIcon aria-hidden="true" /> Export
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent mobileTitle="Export">
                <DropdownMenuItem onSelect={() => setAction('PDF export requested')}>
                  PDF document
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>Image</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent mobileTitle="Image format">
                    <DropdownMenuItem onSelect={() => setAction('PNG export requested')}>
                      PNG image
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setAction('JPEG export requested')}>
                      JPEG image
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem disabled>
              <ShareIcon aria-hidden="true" /> Share with team
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem destructive onSelect={() => setAction('Archive requested')}>
            <TrashIcon aria-hidden="true" /> Archive project
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="m-0 min-h-5 text-center text-xs text-muted-foreground">
        {action}
      </p>
    </div>
  );
}

export { DropdownMenuDemo };
