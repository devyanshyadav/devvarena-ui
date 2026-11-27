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
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import {
  CaretDownIcon,
  SlidersIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from '@/components/library/soft-icons';

function DropdownMenuEditorViewDemo() {
  const [lineNumbers, setLineNumbers] = useState(true);
  const [minimap, setMinimap] = useState(false);
  const [wordWrap, setWordWrap] = useState(true);
  const [panel, setPanel] = useState('bottom');
  const [zoom, setZoom] = useState(100);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 shadow-sm">
        <span className="truncate font-mono text-xs text-muted-foreground">
          editor.config.ts · {zoom}%
        </span>
        <DropdownMenu loop={false}>
          <DropdownMenuTrigger size="sm">
            <SlidersIcon aria-hidden="true" />
            View
            <CaretDownIcon aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60" mobileTitle="Editor view">
            <DropdownMenuGroup>
              <DropdownMenuLabel inset>Appearance</DropdownMenuLabel>
              <DropdownMenuCheckboxItem
                value="line-numbers"
                checked={lineNumbers}
                onCheckedChange={setLineNumbers}
                inset
              >
                Line numbers
                <DropdownMenuItemIndicator keepMounted />
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                value="minimap"
                checked={minimap}
                onCheckedChange={setMinimap}
                inset
              >
                Minimap
                <DropdownMenuItemIndicator keepMounted />
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                value="word-wrap"
                checked={wordWrap}
                onCheckedChange={setWordWrap}
                inset
              >
                Word wrap
                <DropdownMenuItemIndicator keepMounted />
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem value="autosave" defaultChecked disabled inset>
                Autosave (managed)
                <DropdownMenuItemIndicator keepMounted />
              </DropdownMenuCheckboxItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuRadioGroup name="panel" value={panel} onValueChange={setPanel}>
              <DropdownMenuLabel inset>Terminal panel</DropdownMenuLabel>
              <DropdownMenuRadioItem value="bottom" inset>
                Bottom
                <DropdownMenuItemIndicator keepMounted />
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="right" inset>
                Right
                <DropdownMenuItemIndicator keepMounted />
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="hidden" inset>
                Hidden
                <DropdownMenuItemIndicator keepMounted />
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuLabel inset>Zoom ({zoom}%)</DropdownMenuLabel>
              <DropdownMenuItem
                value="zoom-in"
                label="Zoom in"
                closeOnSelect={false}
                disabled={zoom >= 150}
                onSelect={() => setZoom((z) => Math.min(150, z + 10))}
              >
                <DropdownMenuItemIcon>
                  <ZoomInIcon />
                </DropdownMenuItemIcon>
                Zoom in
                <DropdownMenuShortcut>⌘+</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem
                value="zoom-out"
                label="Zoom out"
                closeOnSelect={false}
                disabled={zoom <= 70}
                onSelect={() => setZoom((z) => Math.max(70, z - 10))}
              >
                <DropdownMenuItemIcon>
                  <ZoomOutIcon />
                </DropdownMenuItemIcon>
                Zoom out
                <DropdownMenuShortcut>⌘-</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem
                value="zoom-reset"
                inset
                closeOnSelect={false}
                disabled={zoom === 100}
                onSelect={() => setZoom(100)}
              >
                Reset zoom
                <DropdownMenuShortcut>⌘0</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-border/70 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
        <span>Lines: {lineNumbers ? 'on' : 'off'}</span>
        <span>·</span>
        <span>Minimap: {minimap ? 'on' : 'off'}</span>
        <span>·</span>
        <span>Wrap: {wordWrap ? 'on' : 'off'}</span>
        <span>·</span>
        <span>Panel: {panel}</span>
      </div>
    </div>
  );
}

export { DropdownMenuEditorViewDemo };
