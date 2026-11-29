'use client';

import { type ReactNode, useId } from 'react';
import { Label } from '@/components/library/label';
import { clampWaveDelay, textFieldLabelSegmenter } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type EditorLabelProps = {
  label?: string;
  labelVariant?: 'standard' | 'floating' | 'wave';
  waveDelay?: number;
};

type EditorLabelLayoutProps = EditorLabelProps & {
  id?: string;
  underline?: boolean;
  children: (id: string, animated: boolean) => ReactNode;
};

function EditorLabelLayout({
  id,
  label,
  labelVariant = 'standard',
  waveDelay = 24,
  underline,
  children,
}: EditorLabelLayoutProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const animated = labelVariant !== 'standard';
  const wave = labelVariant === 'wave';
  const segments = wave && label ? [...textFieldLabelSegmenter.segment(label)] : [];
  const delay = clampWaveDelay(waveDelay, segments.length);

  return (
    <div
      className={cn(
        'group/editor-label relative grid w-full min-w-0 gap-2',
        animated &&
          'focus-within:[--editor-label-lift:1] has-[[data-slot=token-input-editor]:not([data-empty])]:[--editor-label-lift:1] has-[[data-slot=trigger-menu-input]:not(:placeholder-shown)]:[--editor-label-lift:1]',
      )}
    >
      <Label
        htmlFor={controlId}
        data-label-variant={labelVariant}
        className={cn(
          'text-sm font-medium',
          animated &&
            'absolute start-2 top-2 z-10 max-w-[calc(100%-1rem)] overflow-x-clip px-1 text-muted-foreground group-focus-within/editor-label:text-primary',
          animated && underline && '-start-1',
          animated &&
            !wave &&
            'transition-[top,translate,scale,color] duration-200 ease-out top-[calc(0.5rem*(1-var(--editor-label-lift,0)))] translate-y-[calc(-50%*var(--editor-label-lift,0))] scale-[calc(1-0.15*var(--editor-label-lift,0))] motion-reduce:transition-none',
          animated &&
            !wave &&
            'origin-left rtl:origin-right bg-linear-to-b from-background via-background via-50% to-transparent [background-size:100%_calc(100%*var(--editor-label-lift,0))] bg-no-repeat',
        )}
      >
        {wave ? (
          <>
            <span className="sr-only">{label}</span>
            <span aria-hidden="true" className="whitespace-pre">
              {segments.map(({ index, segment }, position) => (
                <span
                  key={index}
                  className="inline-block origin-left transition-[translate,scale,color] duration-200 ease-out translate-y-[calc(-1rem*var(--editor-label-lift,0))] scale-[calc(1-0.15*var(--editor-label-lift,0))] motion-reduce:transition-none rtl:origin-right"
                  style={{ transitionDelay: `${position * delay}ms` }}
                >
                  {segment === ' ' ? '\u00a0' : segment}
                </span>
              ))}
            </span>
          </>
        ) : (
          label
        )}
      </Label>
      {children(controlId, animated)}
    </div>
  );
}

export { EditorLabelLayout, type EditorLabelProps };
