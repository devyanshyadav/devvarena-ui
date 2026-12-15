import { cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import {
  concentricRadiusVariable,
  controlHeights,
  controlTextSizes,
  type StandardControlSize,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const inputGroupSizes = cva('', {
  variants: {
    size: {
      xs: '[&_:is(button,a,input,[data-slot=input],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:h-7 [&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:text-xs',
      sm: '[&_:is(button,a,input,[data-slot=input],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:h-8 [&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:text-xs',
      md: '[&_:is(button,a,input,[data-slot=input],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:h-10 [&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:text-sm',
      lg: '[&_:is(button,a,input,[data-slot=input],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:h-12 [&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:text-base',
    } satisfies Record<StandardControlSize, string>,
  },
});

const inputGroupTextSizes = cva('', {
  variants: {
    size: {
      xs: `${controlHeights.xs} px-2.5 ${controlTextSizes.xs} [&_svg:not([class*='size-'])]:size-3.5`,
      sm: `${controlHeights.sm} px-3 ${controlTextSizes.sm}`,
      md: `${controlHeights.md} px-3.5 ${controlTextSizes.md}`,
      lg: `${controlHeights.lg} px-4 ${controlTextSizes.lg}`,
    } satisfies Record<StandardControlSize, string>,
  },
});

type InputGroupProps = ComponentProps<'div'> & {
  size?: StandardControlSize;
  orientation?: 'horizontal' | 'vertical';
};

function InputGroup({ size, orientation = 'horizontal', className, ...props }: InputGroupProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: InputGroup joins mixed controls into one bar; fieldset breaks flex alignment.
    <div
      {...props}
      role="group"
      data-slot="input-group"
      data-size={size}
      data-orientation={orientation}
      className={cn(
        'group/input-group isolate flex min-w-0 items-stretch rounded-lg border border-input bg-card text-card-foreground shadow-sm [--concentric-inset:1px]',
        concentricRadiusVariable,
        orientation === 'horizontal'
          ? [
              'flex-row',
              '[&>[data-slot=input-group-item]~[data-slot=input-group-item]]:border-s [&>[data-slot=input-group-item]~[data-slot=input-group-item]]:border-border',
              '[&>[data-slot=input-group-item]~[data-slot=input-group-item]]:[--ig-tl:0px] [&>[data-slot=input-group-item]~[data-slot=input-group-item]]:[--ig-bl:0px]',
              '[&>[data-slot=input-group-item]:has(~[data-slot=input-group-item])]:[--ig-tr:0px] [&>[data-slot=input-group-item]:has(~[data-slot=input-group-item])]:[--ig-br:0px]',
            ]
          : [
              'flex-col',
              '[&>[data-slot=input-group-item]~[data-slot=input-group-item]]:border-t [&>[data-slot=input-group-item]~[data-slot=input-group-item]]:border-border',
              '[&>[data-slot=input-group-item]~[data-slot=input-group-item]]:[--ig-tl:0px] [&>[data-slot=input-group-item]~[data-slot=input-group-item]]:[--ig-tr:0px]',
              '[&>[data-slot=input-group-item]:has(~[data-slot=input-group-item])]:[--ig-bl:0px] [&>[data-slot=input-group-item]:has(~[data-slot=input-group-item])]:[--ig-br:0px]',
              '[&>[data-slot=input-group-item]>*:not([popover]):not([data-slot$=-content])]:w-full',
            ],
        inputGroupSizes({ size }),
        className,
      )}
    />
  );
}

type InputGroupItemProps = ComponentProps<'div'> & {
  grow?: boolean;
};

function InputGroupItem({ grow = false, className, ...props }: InputGroupItemProps) {
  return (
    <div
      {...props}
      data-slot="input-group-item"
      className={cn(
        'relative flex min-w-0 items-stretch focus-within:z-10 hover:z-10 has-[[data-open]]:z-10',
        grow && 'flex-1 [&>*:not([popover]):not([data-slot$=-content])]:w-full',
        '[&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:border-0',
        '[&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:shadow-none',
        '[&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:rounded-ss-[var(--ig-tl,var(--concentric-radius))]',
        '[&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:rounded-se-[var(--ig-tr,var(--concentric-radius))]',
        '[&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:rounded-es-[var(--ig-bl,var(--concentric-radius))]',
        '[&_:is(button,a,input,textarea,[data-slot=input],[data-slot=textarea],[data-slot=autocomplete-input],[data-slot=select-trigger],[data-slot=number-input-group],[data-slot=time-input],[data-slot=date-input],[data-slot=date-picker-trigger],[data-slot=input-group-text],[data-input-group-control]):not(:where([data-slot=input-group-item]_:is([popover],[data-slot$=-content])_*))]:rounded-ee-[var(--ig-br,var(--concentric-radius))]',
        className,
      )}
    />
  );
}

type InputGroupTextProps = ComponentProps<'div'> & {
  size?: StandardControlSize;
};

function InputGroupText({ size = 'md', className, ...props }: InputGroupTextProps) {
  return (
    <div
      {...props}
      data-slot="input-group-text"
      data-size={size}
      className={cn(
        "flex items-center gap-2 rounded-lg border border-input bg-muted font-medium text-muted-foreground shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        inputGroupTextSizes({ size }),
        className,
      )}
    />
  );
}

export type { InputGroupItemProps, InputGroupProps, InputGroupTextProps };
export { InputGroup, InputGroupItem, InputGroupText };
