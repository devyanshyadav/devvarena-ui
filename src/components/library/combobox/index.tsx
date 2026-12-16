'use client';

import {
  ComboboxEmpty,
  Combobox as SDKCombobox,
  ComboboxArrow as SDKComboboxArrow,
  ComboboxChip as SDKComboboxChip,
  ComboboxChipRemove as SDKComboboxChipRemove,
  ComboboxChips as SDKComboboxChips,
  ComboboxChipsOverflow as SDKComboboxChipsOverflow,
  ComboboxClear as SDKComboboxClear,
  ComboboxContent as SDKComboboxContent,
  ComboboxCreate as SDKComboboxCreate,
  ComboboxGroup as SDKComboboxGroup,
  ComboboxGroupLabel as SDKComboboxGroupLabel,
  ComboboxInput as SDKComboboxInput,
  ComboboxItem as SDKComboboxItem,
  ComboboxItemIcon as SDKComboboxItemIcon,
  ComboboxItemIndicator as SDKComboboxItemIndicator,
  ComboboxItemText as SDKComboboxItemText,
  ComboboxLabel as SDKComboboxLabel,
  ComboboxList as SDKComboboxList,
  type ComboboxProps as SDKComboboxProps,
  ComboboxSelectAll as SDKComboboxSelectAll,
  ComboboxSeparator as SDKComboboxSeparator,
  ComboboxStatus as SDKComboboxStatus,
  ComboboxTrigger as SDKComboboxTrigger,
} from '@ui-sdk/react/combobox';
import { cva } from 'class-variance-authority';
import { Check, ChevronDown, X } from 'lucide-react';
import { type ComponentProps, createContext, type ReactNode, useContext } from 'react';
import { type BadgeProps, badgeVariants } from '@/components/library/badge';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { type InputProps, inputVariants } from '@/components/library/input';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { ValueTransition } from '@/hooks/use-value-transition';
import {
  concentricRadius,
  controlMinHeights,
  controlTextSizes,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const ComboboxSizeContext = createContext<StandardControlSize>('md');

const comboboxRowStyles = cva(
  `relative flex min-w-0 cursor-pointer touch-manipulation select-none items-center ${concentricRadius} text-start outline-none [@media(pointer:coarse)]:min-h-11 data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-pending:cursor-progress data-pending:opacity-60 data-selected:font-medium`,
  {
    variants: {
      size: {
        xs: `${controlMinHeights.xs} gap-1.5 px-2 ${controlTextSizes.xs}`,
        sm: `${controlMinHeights.sm} gap-2 px-2.5 ${controlTextSizes.sm}`,
        md: `${controlMinHeights.md} gap-2.5 px-2.5 ${controlTextSizes.md}`,
        lg: `${controlMinHeights.lg} gap-2.5 px-3 ${controlTextSizes.lg}`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

const comboboxGroupLabelStyles = cva('font-medium text-muted-foreground', {
  variants: {
    size: {
      xs: 'px-2 py-1 text-xs',
      sm: 'px-2.5 py-1 text-xs',
      md: 'px-2.5 py-1.5 text-xs',
      lg: 'px-3 py-2 text-sm',
    } satisfies Record<StandardControlSize, string>,
  },
  defaultVariants: { size: 'md' },
});

const HIGHLIGHT_SELECTOR =
  ':is([data-slot="combobox-item"],[data-slot="combobox-create"],[data-slot="combobox-select-all"]):not([data-disabled])';

const chevron = (
  <ChevronDown
    aria-hidden="true"
    className="transition-transform in-data-open:rotate-180 motion-reduce:transition-none"
  />
);
const close = <X aria-hidden="true" />;
const check = <Check aria-hidden="true" />;

type ComboboxProps<T = string, Multiple extends boolean | undefined = false> = SDKComboboxProps<
  T,
  Multiple
> & {
  size?: StandardControlSize;
};

function Combobox<T = string, Multiple extends boolean | undefined = false>({
  presentation = 'auto',
  size = 'md',
  ...props
}: ComboboxProps<T, Multiple>) {
  return (
    <ComboboxSizeContext value={size}>
      <SDKCombobox<T, Multiple>
        {...(props as SDKComboboxProps<T, Multiple>)}
        presentation={presentation}
      />
    </ComboboxSizeContext>
  );
}

function ComboboxItemIndicator({
  className,
  children,
  ...props
}: ComponentProps<typeof SDKComboboxItemIndicator>) {
  return (
    <SDKComboboxItemIndicator
      {...props}
      className={partClass(
        'ms-auto inline-grid size-4 shrink-0 place-items-center text-primary [&>svg]:size-full',
        className,
      )}
    >
      {children ?? check}
    </SDKComboboxItemIndicator>
  );
}

function ComboboxSeparator({ className, ...props }: ComponentProps<typeof SDKComboboxSeparator>) {
  return (
    <SDKComboboxSeparator
      {...props}
      render={<Separator />}
      className={partClass('my-1', className)}
    />
  );
}

type ComboboxInputProps = Omit<ComponentProps<typeof SDKComboboxInput>, 'size'> &
  Pick<InputProps, 'size' | 'variant' | 'icon' | 'iconPosition'>;

function ComboboxInput({
  size: sizeProp,
  variant = 'filled',
  icon,
  iconPosition = 'start',
  className,
  ...props
}: ComboboxInputProps) {
  const inheritedSize = useContext(ComboboxSizeContext);
  const inputSize = sizeProp ?? inheritedSize;

  const inputElement = (
    <SDKComboboxInput
      {...props}
      data-icon-position={icon ? iconPosition : undefined}
      data-size={inputSize}
      data-variant={variant}
      className={partClass(inputVariants({ size: inputSize, variant }), className)}
    />
  );

  if (!icon) return inputElement;

  return (
    <div className="group/input relative w-full min-w-0">
      {inputElement}
      <span
        aria-hidden="true"
        data-icon-position={iconPosition}
        className={cn(
          'pointer-events-none absolute top-1/2 inline-flex size-4 -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors duration-200 data-[icon-position=start]:start-3 data-[icon-position=end]:end-3 group-has-[input:focus]/input:text-primary motion-reduce:transition-none [&>svg]:size-full',
          props.disabled && 'opacity-50',
        )}
      >
        {icon}
      </span>
    </div>
  );
}

type ComboboxListProps = ComponentProps<typeof SDKComboboxList>;

function ComboboxList({ className, children, ...props }: ComboboxListProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: HIGHLIGHT_SELECTOR,
    activeAttribute: 'data-highlighted',
  });

  return (
    <div className="scroll-fade min-h-0 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]">
      <div ref={containerRef} className="relative isolate [--concentric-inset:0.25rem]">
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
        <SDKComboboxList
          {...props}
          className={partClass(
            'relative grid min-w-0 gap-0.5 p-1 [&_[data-slot=combobox-empty]:empty]:hidden [&_[data-slot=combobox-empty]:not(:empty)]:px-3 [&_[data-slot=combobox-empty]:not(:empty)]:py-4 [&_[data-slot=combobox-empty]:not(:empty)]:text-center [&_[data-slot=combobox-empty]:not(:empty)]:text-sm [&_[data-slot=combobox-empty]:not(:empty)]:text-muted-foreground',
            className,
          )}
        >
          {children}
        </SDKComboboxList>
      </div>
    </div>
  );
}

type ComboboxTriggerProps = ComponentProps<typeof SDKComboboxTrigger> &
  Pick<ButtonProps, 'size' | 'variant'>;

function ComboboxTrigger({ size, variant, className, children, ...props }: ComboboxTriggerProps) {
  const iconOnly = children == null && props.render == null;
  const resolvedSize = size ?? (iconOnly ? 'icon-sm' : 'sm');
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  return (
    <SDKComboboxTrigger
      {...props}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      className={partClass(
        buttonVariants({ size: resolvedSize, variant: resolvedVariant }),
        className,
      )}
    >
      {children ?? chevron}
    </SDKComboboxTrigger>
  );
}

type ComboboxClearProps = ComponentProps<typeof SDKComboboxClear> &
  Pick<ButtonProps, 'size' | 'variant'>;

function ComboboxClear({ size, variant, className, children, ...props }: ComboboxClearProps) {
  const iconOnly = children == null && props.render == null;
  const resolvedSize = size ?? (iconOnly ? 'icon-sm' : 'sm');
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  return (
    <SDKComboboxClear
      {...props}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      className={partClass(
        buttonVariants({ size: resolvedSize, variant: resolvedVariant }),
        className,
      )}
    >
      {children ?? close}
    </SDKComboboxClear>
  );
}

function ComboboxChipRemove({
  className,
  children,
  ...props
}: ComponentProps<typeof SDKComboboxChipRemove>) {
  return (
    <SDKComboboxChipRemove
      {...props}
      className={partClass(
        'inline-grid size-4 shrink-0 cursor-pointer place-items-center rounded-sm text-current/65 transition-[background-color,color,opacity] duration-150 hover:bg-foreground/10 hover:text-current focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-3',
        className,
      )}
    >
      {children ?? close}
    </SDKComboboxChipRemove>
  );
}

function ComboboxLabel({ className, ...props }: ComponentProps<typeof SDKComboboxLabel>) {
  return (
    <SDKComboboxLabel
      {...props}
      className={partClass('block text-sm font-medium data-disabled:opacity-50', className)}
    />
  );
}

type ComboboxContentProps = ComponentProps<typeof SDKComboboxContent> & {
  mobileTitle?: ReactNode;
};

function ComboboxContent({
  sideOffset = 4,
  mobileTitle,
  className,
  children,
  ...props
}: ComboboxContentProps) {
  const size = useContext(ComboboxSizeContext);

  return (
    <SDKComboboxContent
      {...props}
      sideOffset={sideOffset}
      data-size={size}
      className={partClass(
        'group/combobox-content not-prose flex max-h-(--available-height,22rem) min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-sm data-[presentation=popover]:w-(--anchor-width) data-[presentation=sheet]:h-[min(32rem,80dvh)] data-[presentation=sheet]:max-h-none data-[presentation=sheet]:w-full data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-x-0 data-[presentation=sheet]:border-b-0 data-[presentation=sheet]:pb-[max(0.5rem,env(safe-area-inset-bottom))] origin-(--transform-origin) data-[presentation=popover]:transition-[opacity,scale,filter] data-[presentation=popover]:duration-200 data-[presentation=popover]:ease-out data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-ending-style:opacity-0 motion-safe:data-[presentation=popover]:data-starting-style:scale-95 motion-safe:data-[presentation=popover]:data-ending-style:scale-[0.98] motion-safe:data-[presentation=popover]:data-starting-style:blur-[3px] motion-safe:data-[presentation=popover]:data-ending-style:blur-[3px] motion-reduce:data-[presentation=popover]:transition-none',
        className,
      )}
    >
      {(state) => (
        <>
          {mobileTitle != null && (
            <div className="relative mx-1 mt-1 hidden shrink-0 px-3 py-3 group-data-[presentation=sheet]/combobox-content:block">
              <p className="m-0 break-words text-base font-semibold leading-6">{mobileTitle}</p>
              <Separator className="absolute inset-x-1 bottom-0 w-auto" />
            </div>
          )}
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKComboboxContent>
  );
}

function ComboboxItem<T = string>({
  className,
  ...props
}: ComponentProps<typeof SDKComboboxItem<T>>) {
  const size = useContext(ComboboxSizeContext);
  return (
    <SDKComboboxItem<T>
      {...props}
      data-size={size}
      className={partClass(comboboxRowStyles({ size }), className)}
    />
  );
}

function ComboboxGroup({ className, ...props }: ComponentProps<typeof SDKComboboxGroup>) {
  return <SDKComboboxGroup {...props} className={partClass('grid gap-0.5', className)} />;
}

function ComboboxGroupLabel({ className, ...props }: ComponentProps<typeof SDKComboboxGroupLabel>) {
  const size = useContext(ComboboxSizeContext);
  return (
    <SDKComboboxGroupLabel
      {...props}
      className={partClass(comboboxGroupLabelStyles({ size }), className)}
    />
  );
}

function ComboboxStatus({ className, ...props }: ComponentProps<typeof SDKComboboxStatus>) {
  return (
    <SDKComboboxStatus
      {...props}
      className={partClass('px-3 py-2 text-xs text-muted-foreground empty:hidden', className)}
    />
  );
}

function ComboboxItemIcon({ className, ...props }: ComponentProps<typeof SDKComboboxItemIcon>) {
  return (
    <SDKComboboxItemIcon
      {...props}
      className={partClass(
        'inline-flex size-4 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-full',
        className,
      )}
    />
  );
}

function ComboboxItemText({ className, ...props }: ComponentProps<typeof SDKComboboxItemText>) {
  return (
    <SDKComboboxItemText
      {...props}
      className={partClass(
        'min-w-0 flex-1 truncate [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-foreground',
        className,
      )}
    />
  );
}

function ComboboxChips({ className, ...props }: ComponentProps<typeof SDKComboboxChips>) {
  return (
    <SDKComboboxChips
      {...props}
      className={partClass('flex min-w-0 flex-wrap items-center gap-1.5', className)}
    />
  );
}

type ComboboxChipProps<T = string> = ComponentProps<typeof SDKComboboxChip<T>> &
  Pick<BadgeProps, 'variant' | 'size'>;

function ComboboxChip<T = string>({
  className,
  variant = 'solid',
  size,
  ...props
}: ComboboxChipProps<T>) {
  const contextSize = useContext(ComboboxSizeContext);
  const chipSize = size ?? contextSize;

  return (
    <SDKComboboxChip<T>
      {...props}
      data-variant={variant}
      data-size={chipSize}
      className={partClass(badgeVariants({ variant, size: chipSize }), 'gap-1 pe-1', className)}
    />
  );
}

function ComboboxCreate({ className, ...props }: ComponentProps<typeof SDKComboboxCreate>) {
  const size = useContext(ComboboxSizeContext);
  return (
    <SDKComboboxCreate
      {...props}
      data-size={size}
      className={partClass(comboboxRowStyles({ size }), className)}
    />
  );
}

function ComboboxSelectAll({ className, ...props }: ComponentProps<typeof SDKComboboxSelectAll>) {
  const size = useContext(ComboboxSizeContext);
  return (
    <SDKComboboxSelectAll
      {...props}
      data-size={size}
      className={partClass(comboboxRowStyles({ size }), className)}
    />
  );
}

type ComboboxChipsOverflowProps = ComponentProps<typeof SDKComboboxChipsOverflow> &
  Pick<BadgeProps, 'variant' | 'size'>;

function ComboboxChipsOverflow({
  className,
  variant = 'soft',
  size,
  children,
  ...props
}: ComboboxChipsOverflowProps) {
  const contextSize = useContext(ComboboxSizeContext);
  const chipSize = size ?? contextSize;

  return (
    <SDKComboboxChipsOverflow
      {...props}
      data-variant={variant}
      data-size={chipSize}
      className={partClass(badgeVariants({ variant, size: chipSize }), className)}
    >
      {children ?? (({ count }) => <ValueTransition value={`+${count}`} />)}
    </SDKComboboxChipsOverflow>
  );
}

function ComboboxArrow({ className, ...props }: ComponentProps<typeof SDKComboboxArrow>) {
  return (
    <SDKComboboxArrow
      {...props}
      className={partClass('size-2 rotate-45 border border-border bg-popover', className)}
    />
  );
}

export {
  ComboboxItems,
  ComboboxValue,
  ComboboxValueIcon,
  createComboboxController,
} from '@ui-sdk/react/combobox';
export {
  Combobox,
  ComboboxArrow,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxChipsOverflow,
  ComboboxClear,
  ComboboxContent,
  type ComboboxContentProps,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  type ComboboxInputProps,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  type ComboboxListProps,
  type ComboboxProps,
  ComboboxSelectAll,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
};
