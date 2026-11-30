'use client';

import { useState } from 'react';
import { Clipboard, ClipboardTrigger } from '@/components/library/clipboard';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuContextTrigger,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuItemIcon,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from '@/components/library/dropdown-menu';
import {
  DvCopy,
  DvExternalLink,
  DvImage,
  DvLayers,
  DvLink,
  DvLock,
  DvTrash,
} from '@/components/library/dv-icons';

function DropdownMenuContextDemo() {
  const [layerAction, setLayerAction] = useState('Right-click, long-press, or press Shift+F10.');

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="grid gap-2.5 sm:grid-cols-[1fr_auto]">
        <DropdownMenu
          onAction={(value) => {
            const labels: Record<string, string> = {
              duplicate: 'Duplicated "Hero Banner" layer.',
              front: 'Brought layer to front.',
              back: 'Sent layer to back.',
              delete: 'Deleted "Hero Banner" layer.',
            };
            setLayerAction(labels[value] ?? `Ran ${value}.`);
          }}
        >
          <DropdownMenuContextTrigger
            tabIndex={0}
            className="flex min-h-24 cursor-context-menu flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-card px-4 py-3 text-center transition-colors hover:border-ring/50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/20"
          >
            <DvImage aria-hidden="true" className="size-5 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Hero Banner · 1440×900</span>
            <span className="text-xs text-muted-foreground">
              Right-click, long-press, or Shift+F10
            </span>
          </DropdownMenuContextTrigger>
          <DropdownMenuContent className="w-56" aria-label="Asset actions">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Hero Banner</DropdownMenuLabel>
              <DropdownMenuItem value="duplicate" shortcut="mod+d">
                <DropdownMenuItemIcon>
                  <DvCopy />
                </DropdownMenuItemIcon>
                Duplicate layer
                <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
              </DropdownMenuItem>
              <Clipboard
                className="block w-full"
                value={typeof window === 'undefined' ? '' : window.location.href}
                onCopySuccess={() => setLayerAction('Copied asset URL to clipboard.')}
                onCopyError={() => setLayerAction('Clipboard unavailable in this browser.')}
              >
                <ClipboardTrigger render={<DropdownMenuItem />} variant="ghost">
                  <DropdownMenuItemIcon>
                    <DvLink />
                  </DropdownMenuItemIcon>
                  Copy asset link
                </ClipboardTrigger>
              </Clipboard>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <DropdownMenuItemIcon>
                    <DvLayers />
                  </DropdownMenuItemIcon>
                  Arrange
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem value="front">Bring to front</DropdownMenuItem>
                  <DropdownMenuItem value="back">Send to back</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem
                render={
                  <a
                    href="/docs/components/dropdown-menu"
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <DropdownMenuItemIcon>
                  <DvExternalLink />
                </DropdownMenuItemIcon>
                Open original in new tab
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem value="delete" destructive>
              <DropdownMenuItemIcon>
                <DvTrash />
              </DropdownMenuItemIcon>
              Delete layer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuContextTrigger
            disabled
            className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-lg border border-border/60 bg-muted/40 px-4 py-3 text-center text-muted-foreground"
          >
            <DvLock aria-hidden="true" className="size-4" />
            <span className="text-xs font-medium">Locked</span>
            <span className="text-xs opacity-75">Native menu</span>
          </DropdownMenuContextTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem value="unlock">Unlock</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
        {layerAction}
      </p>
    </div>
  );
}

export { DropdownMenuContextDemo };
