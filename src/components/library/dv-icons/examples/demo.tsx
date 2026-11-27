'use client';

import { useRef, useState } from 'react';
import { Button } from '@/components/library/button';
import { DvCheck, DvCopy } from '@/components/library/dv-icons';
import { iconRegistry } from '@/components/library/dv-icons/registry';

function serializeSvg(svg: SVGSVGElement): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.removeAttribute('class');
  clone.removeAttribute('data-icon');
  clone.removeAttribute('aria-hidden');
  clone.setAttribute('width', '24');
  clone.setAttribute('height', '24');
  return clone.outerHTML;
}

export function DvIconsDemo() {
  const [copied, setCopied] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copySvg(name: string, tile: HTMLElement | null) {
    const svg = tile?.querySelector<SVGSVGElement>('svg[data-icon]');
    if (!svg) return;
    try {
      await navigator.clipboard.writeText(serializeSvg(svg));
      setCopied(name);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(null), 1500);
    } catch {
      // Ignore clipboard permission errors.
    }
  }

  return (
    <div className="grid w-full max-w-3xl grid-cols-3 gap-3 p-4 md:grid-cols-4 lg:grid-cols-5">
      {Object.entries(iconRegistry).map(([name, Icon]) => {
        const isCopied = copied === name;
        return (
          <div
            key={name}
            className="group/tile relative flex min-w-0 flex-col items-center gap-2.5 rounded-lg p-3 text-foreground transition-colors hover:bg-muted/50"
          >
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={isCopied ? `Copied ${name} SVG` : `Copy ${name} SVG`}
              title={isCopied ? 'Copied SVG' : 'Copy SVG'}
              data-copied={isCopied || undefined}
              onClick={(event) => copySvg(name, event.currentTarget.parentElement)}
              className="absolute end-1 top-1 opacity-0 transition-opacity group-hover/tile:opacity-100 group-focus-within/tile:opacity-100 data-copied:opacity-100"
            >
              {isCopied ? (
                <DvCheck aria-hidden="true" className="text-primary" />
              ) : (
                <DvCopy aria-hidden="true" className="text-muted-foreground" />
              )}
            </Button>
            <Icon className="size-8" />
            <span className="break-all text-center text-xs text-muted-foreground">{name}</span>
          </div>
        );
      })}
    </div>
  );
}
