'use client';

import type { ComponentType } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Clipboard, ClipboardTrigger } from '@/components/library/clipboard';
import { DvCheck, DvCopy, type DvIconProps } from '@/components/library/dv-icons';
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

function IconTile({ name, Icon }: { name: string; Icon: ComponentType<DvIconProps> }) {
  const tile = useRef<HTMLDivElement>(null);
  const [markup, setMarkup] = useState('');
  useEffect(() => {
    const svg = tile.current?.querySelector<SVGSVGElement>('svg[data-icon]');
    if (svg) setMarkup(serializeSvg(svg));
  }, []);

  return (
    <div
      ref={tile}
      className="group/tile relative flex min-w-0 flex-col items-center gap-2.5 rounded-lg p-3 text-foreground transition-colors hover:bg-muted/50"
    >
      <Clipboard value={markup}>
        {({ status }) => (
          <ClipboardTrigger
            variant="ghost"
            size="icon-xs"
            disabled={!markup}
            aria-label={status === 'copied' ? `Copied ${name} SVG` : `Copy ${name} SVG`}
            title={status === 'copied' ? 'Copied SVG' : 'Copy SVG'}
            data-copied={status === 'copied' || undefined}
            className="absolute end-1 top-1 opacity-0 transition-opacity group-hover/tile:opacity-100 group-focus-within/tile:opacity-100 data-copied:opacity-100"
          >
            {status === 'copied' ? (
              <DvCheck aria-hidden="true" className="text-primary" />
            ) : (
              <DvCopy aria-hidden="true" className="text-muted-foreground" />
            )}
          </ClipboardTrigger>
        )}
      </Clipboard>
      <Icon className="size-8" />
      <span className="break-all text-center text-xs text-muted-foreground">{name}</span>
    </div>
  );
}

export function DvIconsDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-3 gap-3 p-4 md:grid-cols-4 lg:grid-cols-5">
      {Object.entries(iconRegistry).map(([name, Icon]) => (
        <IconTile key={name} name={name} Icon={Icon} />
      ))}
    </div>
  );
}
