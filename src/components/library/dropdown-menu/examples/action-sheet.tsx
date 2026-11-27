'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuItemIcon,
  DropdownMenuItemIndicator,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import {
  DotsIcon,
  DownloadIcon,
  HeadphonesIcon,
  PlusIcon,
  ShareIcon,
  TrashIcon,
} from '@/components/library/soft-icons';

function DropdownMenuActionSheetDemo() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const [offline, setOffline] = useState(true);
  const [speed, setSpeed] = useState('1x');
  const [status, setStatus] = useState('Tap the track menu to open a bottom sheet.');

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 shadow-sm">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
            <HeadphonesIcon aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="m-0 truncate text-sm font-medium text-foreground">Midnight Frequencies</p>
            <p className="m-0 truncate text-xs text-muted-foreground">
              Studio Mix · {speed} · {offline ? 'Downloaded' : 'Streaming'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger
              variant="ghost"
              size="icon-sm"
              disabled
              focusableWhenDisabled
              aria-label="Share unavailable offline"
            >
              <ShareIcon aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem value="share">Share</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu
            presentation="sheet"
            open={open}
            onOpenChange={(next) => {
              setOpen(next);
              setPhase(next ? 'opening' : 'closing');
            }}
            onOpenChangeComplete={(isOpen) => setPhase(isOpen ? 'open' : 'closed')}
            onAction={(value) => setStatus(`Selected "${value}" for Midnight Frequencies.`)}
          >
            <DropdownMenuTrigger variant="ghost" size="icon-sm" aria-label="Track options">
              <DotsIcon aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent mobileTitle="Midnight Frequencies" aria-label="Track options">
              <DropdownMenuGroup>
                <DropdownMenuSub delay={120}>
                  <DropdownMenuSubTrigger>
                    <DropdownMenuItemIcon>
                      <PlusIcon />
                    </DropdownMenuItemIcon>
                    Add to playlist
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent
                    mobileTitle="Add to playlist"
                    mobileBackLabel="Back to track options"
                  >
                    <DropdownMenuItem value="Focus Flow">Focus Flow</DropdownMenuItem>
                    <DropdownMenuItem value="Late Night Coding">Late Night Coding</DropdownMenuItem>
                    <DropdownMenuItem value="Design Reviews">Design Reviews</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>

                <DropdownMenuCheckboxItem
                  value="offline"
                  checked={offline}
                  onCheckedChange={setOffline}
                >
                  <DropdownMenuItemIcon>
                    <DownloadIcon />
                  </DropdownMenuItemIcon>
                  Keep downloaded
                  <DropdownMenuItemIndicator keepMounted />
                </DropdownMenuCheckboxItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuRadioGroup name="speed" value={speed} onValueChange={setSpeed}>
                <DropdownMenuLabel inset>Playback speed</DropdownMenuLabel>
                {['0.75x', '1x', '1.25x', '1.5x'].map((rate) => (
                  <DropdownMenuRadioItem key={rate} value={rate} inset>
                    {rate}
                    <DropdownMenuItemIndicator keepMounted />
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>

              <DropdownMenuSeparator />

              <DropdownMenuItem value="Remove from queue" destructive>
                <DropdownMenuItemIcon>
                  <TrashIcon />
                </DropdownMenuItemIcon>
                Remove from queue
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
        {status} ({phase})
      </p>
    </div>
  );
}

export { DropdownMenuActionSheetDemo };
