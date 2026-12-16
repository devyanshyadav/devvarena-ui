'use client';

import {
  AutocompleteList,
  Autocomplete as SDKAutocomplete,
  AutocompleteArrow as SDKAutocompleteArrow,
  AutocompleteClear as SDKAutocompleteClear,
  AutocompleteContent as SDKAutocompleteContent,
  AutocompleteInput as SDKAutocompleteInput,
  AutocompleteItem as SDKAutocompleteItem,
  AutocompleteSeparator as SDKAutocompleteSeparator,
  AutocompleteTrigger as SDKAutocompleteTrigger,
} from '@ui-sdk/react/autocomplete';
import { mergeProps } from '@ui-sdk/react/primitive';
import { ChevronDown, X } from 'lucide-react';
import { type ComponentProps, createContext, useContext, useMemo } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { type InputProps, inputVariants } from '@/components/library/input';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  concentricRadiusVariable,
  controlMinHeights,
  controlTextSizes,
  partClass,
  type StandardControlSize,
  slidingHighlight,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const AutocompleteSizeContext = createContext<StandardControlSize>('md');

type AutocompleteProps = ComponentProps<typeof SDKAutocomplete> & {
  size?: StandardControlSize;
};

function Autocomplete({ presentation = 'auto', size = 'md', ...props }: AutocompleteProps) {
  return (
    <AutocompleteSizeContext value={size}>
      <SDKAutocomplete {...props} presentation={presentation} />
    </AutocompleteSizeContext>
  );
}

const toggleIcon = (
  <ChevronDown
    aria-hidden="true"
    className="transition-transform in-data-open:rotate-180 motion-reduce:transition-none"
  />
);
const clearIcon = <X aria-hidden="true" />;

type AutocompleteInputProps = Omit<ComponentProps<typeof SDKAutocompleteInput>, 'size'> &
  Pick<InputProps, 'size' | 'variant' | 'icon' | 'iconPosition'>;

function AutocompleteInput({
  size: sizeProp,
  variant = 'filled',
  icon,
  iconPosition = 'start',
  placeholder,
  className,
  ...props
}: AutocompleteInputProps) {
  const inheritedSize = useContext(AutocompleteSizeContext);
  const size = sizeProp ?? inheritedSize;
  const inputElement = (
    <SDKAutocompleteInput
      {...props}
      data-icon-position={icon ? iconPosition : undefined}
      placeholder={placeholder || ' '}
      data-size={size}
      data-variant={variant}
      className={partClass(inputVariants({ size, variant }), className)}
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

function AutocompleteInputGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="autocomplete-input-group"
      className={cn(
        'group/field relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-1',
        '[&>[data-slot=autocomplete-input]]:col-span-full [&>[data-slot=autocomplete-input]]:row-start-1',
        '[&>[data-slot=autocomplete-clear]]:col-start-2 [&>[data-slot=autocomplete-trigger]]:col-start-3',
        '[&>:is([data-slot=autocomplete-clear],[data-slot=autocomplete-trigger])]:relative [&>:is([data-slot=autocomplete-clear],[data-slot=autocomplete-trigger])]:row-start-1',
        '[&>:is([data-slot=autocomplete-clear],[data-slot=autocomplete-trigger]):last-child]:me-1.5',
        '[&:has(>:is([data-slot=autocomplete-clear],[data-slot=autocomplete-trigger]):not([hidden]))>[data-slot=autocomplete-input]]:pe-10',
        '[&:has(>[data-slot=autocomplete-clear]:not([hidden])):has(>[data-slot=autocomplete-trigger]:not([hidden]))>[data-slot=autocomplete-input]]:pe-18',
        '[&:not(:has(>[data-slot=autocomplete-input]))]:hidden',
        className,
      )}
    />
  );
}

type AutocompleteTriggerProps = ComponentProps<typeof SDKAutocompleteTrigger> &
  Pick<ButtonProps, 'size' | 'variant'>;

function AutocompleteTrigger({
  children,
  variant,
  size,
  className,
  'aria-label': label,
  ...props
}: AutocompleteTriggerProps) {
  const iconOnly = children == null && props.render == null;
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  const resolvedSize = size ?? (iconOnly ? 'icon-xs' : 'xs');
  return (
    <SDKAutocompleteTrigger
      {...props}
      aria-label={label ?? (iconOnly ? 'Toggle suggestions' : undefined)}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      className={partClass(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        className,
      )}
    >
      {children ?? toggleIcon}
    </SDKAutocompleteTrigger>
  );
}

type AutocompleteClearProps = ComponentProps<typeof SDKAutocompleteClear> &
  Pick<ButtonProps, 'size' | 'variant'>;

function AutocompleteClear({
  children,
  variant,
  size,
  className,
  'aria-label': label,
  ...props
}: AutocompleteClearProps) {
  const iconOnly = children == null && props.render == null;
  const resolvedVariant = variant ?? (iconOnly ? 'ghost' : 'secondary');
  const resolvedSize = size ?? (iconOnly ? 'icon-xs' : 'xs');
  return (
    <SDKAutocompleteClear
      {...props}
      aria-label={label ?? (iconOnly ? 'Clear text' : undefined)}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      className={partClass(
        buttonVariants({ variant: resolvedVariant, size: resolvedSize }),
        className,
      )}
    >
      {children ?? clearIcon}
    </SDKAutocompleteClear>
  );
}

const itemSizeClasses = {
  xs: '[&_[data-slot=autocomplete-item]]:min-h-7 [&_[data-slot=autocomplete-item]]:text-xs',
  sm: '[&_[data-slot=autocomplete-item]]:min-h-8 [&_[data-slot=autocomplete-item]]:text-xs',
  md: '[&_[data-slot=autocomplete-item]]:min-h-10 [&_[data-slot=autocomplete-item]]:text-sm',
  lg: '[&_[data-slot=autocomplete-item]]:min-h-12 [&_[data-slot=autocomplete-item]]:text-base',
} as const satisfies Record<StandardControlSize, string>;

function AutocompleteContent({
  sideOffset = 4,
  className,
  children,
  ref,
  ...props
}: ComponentProps<typeof SDKAutocompleteContent>) {
  const size = useContext(AutocompleteSizeContext);
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: suggestionSelector,
    activeAttribute: 'data-highlighted',
  });
  const contentRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <SDKAutocompleteContent
      {...props}
      ref={contentRef}
      sideOffset={sideOffset}
      className={partClass(
        `not-prose isolate m-0 flex overflow-hidden max-h-[min(18rem,var(--available-height,18rem))] w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) flex-col rounded-lg border border-border bg-popover p-1 [--concentric-inset:0.25rem] text-popover-foreground shadow-sm outline-none ${concentricRadiusVariable}`,
        'data-[presentation=sheet]:h-[min(24rem,85dvh)] data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-x-0 data-[presentation=sheet]:border-b-0 data-[presentation=sheet]:pb-[max(0.25rem,env(safe-area-inset-bottom))] [--sheet-backdrop:rgb(0_0_0/0.4)]',
        'data-[presentation=popover]:transition-[opacity,scale,filter] data-[presentation=popover]:duration-200 data-[presentation=popover]:ease-out data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-ending-style:opacity-0 motion-safe:data-[presentation=popover]:data-starting-style:scale-95 motion-safe:data-[presentation=popover]:data-starting-style:blur-[3px] motion-safe:data-[presentation=popover]:data-ending-style:scale-[0.98] motion-safe:data-[presentation=popover]:data-ending-style:blur-[3px] motion-reduce:data-[presentation=popover]:transition-none',
        '[&_[data-slot=autocomplete-empty]:empty]:hidden [&_[data-slot=autocomplete-empty]:not(:empty)]:px-3 [&_[data-slot=autocomplete-empty]:not(:empty)]:py-2 [&_[data-slot=autocomplete-empty]:not(:empty)]:text-sm [&_[data-slot=autocomplete-empty]:not(:empty)]:text-muted-foreground [&_[data-slot=autocomplete-status]:empty]:hidden [&_[data-slot=autocomplete-status]]:px-3 [&_[data-slot=autocomplete-status]]:text-xs [&_[data-slot=autocomplete-status]]:text-muted-foreground',
        '[&_[data-slot=autocomplete-list]]:scroll-fade [&_[data-slot=autocomplete-list]]:min-h-0 [&_[data-slot=autocomplete-list]]:overflow-y-auto [&_[data-slot=autocomplete-list]]:overscroll-contain [&_[data-slot=autocomplete-list]]:[scrollbar-width:thin] [&_[data-slot=autocomplete-list]]:[scrollbar-color:var(--border)_transparent]',
        '[&_[data-slot=autocomplete-item]]:flex [&_[data-slot=autocomplete-item]]:cursor-default [&_[data-slot=autocomplete-item]]:items-center [&_[data-slot=autocomplete-item]]:gap-2 [&_[data-slot=autocomplete-item]]:rounded-(--concentric-radius) [&_[data-slot=autocomplete-item]]:px-3 [&_[data-slot=autocomplete-item]]:py-1.5 [&_[data-slot=autocomplete-item]]:[overflow-wrap:anywhere]',
        itemSizeClasses[size],
        '[&_[data-slot=autocomplete-item][data-highlighted]]:text-accent-foreground [&_[data-slot=autocomplete-item][data-disabled]]:opacity-50',
        '[&_[data-slot=autocomplete-group-label]]:px-3 [&_[data-slot=autocomplete-group-label]]:py-2 [&_[data-slot=autocomplete-group-label]]:text-xs [&_[data-slot=autocomplete-group-label]]:font-medium [&_[data-slot=autocomplete-group-label]]:text-muted-foreground',
        '[&_[data-slot=autocomplete-item-icon]]:size-4 [&_[data-slot=autocomplete-item-icon]]:shrink-0 [&_[data-slot=autocomplete-item-icon]>svg]:size-full [&_[data-slot=autocomplete-item-icon]]:text-muted-foreground',
        '[&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-inherit',
        className,
      )}
    >
      {typeof children === 'function' ? (
        (state) => (
          <>
            <span aria-hidden="true" className={slidingHighlight} style={highlightStyle} />
            {children(state)}
          </>
        )
      ) : (
        <>
          <span aria-hidden="true" className={slidingHighlight} style={highlightStyle} />
          {children ?? <AutocompleteList />}
        </>
      )}
    </SDKAutocompleteContent>
  );
}

const suggestionSelector =
  '[data-slot="autocomplete-item"]:not([data-disabled]):not([aria-disabled="true"])';

function AutocompleteArrow({ className, ...props }: ComponentProps<typeof SDKAutocompleteArrow>) {
  return (
    <SDKAutocompleteArrow
      {...props}
      className={partClass(
        'size-2 rotate-45 border-border bg-popover data-[side=bottom]:-top-1 data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=top]:-bottom-1 data-[side=top]:border-e data-[side=top]:border-b data-[side=left]:-right-1 data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:-left-1 data-[side=right]:border-s data-[side=right]:border-b',
        className,
      )}
    />
  );
}

const separatorSurface = <Separator decorative={false} className="my-1" />;

function AutocompleteItem({ className, ...props }: ComponentProps<typeof SDKAutocompleteItem>) {
  const size = useContext(AutocompleteSizeContext);
  return (
    <SDKAutocompleteItem
      {...props}
      data-size={size}
      className={partClass(
        `flex cursor-default items-center gap-2 ${concentricRadius} px-3 py-1.5 [overflow-wrap:anywhere]`,
        controlMinHeights[size],
        controlTextSizes[size],
        className,
      )}
    />
  );
}

function AutocompleteSeparator(props: ComponentProps<typeof SDKAutocompleteSeparator>) {
  return <SDKAutocompleteSeparator render={separatorSurface} {...props} />;
}

export type {
  AutocompleteController,
  AutocompleteOpenChangeReason,
  AutocompleteOptions,
  AutocompleteSubmitDetails,
  AutocompleteValueChangeReason,
  ListData,
  SearchFilter,
} from '@ui-sdk/react/autocomplete';
export {
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteItemIcon,
  AutocompleteItems,
  AutocompleteItemText,
  AutocompleteStatus,
  createAutocompleteController,
} from '@ui-sdk/react/autocomplete';

export {
  Autocomplete,
  AutocompleteArrow,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteInputGroup,
  type AutocompleteInputProps,
  AutocompleteItem,
  AutocompleteList,
  type AutocompleteProps,
  AutocompleteSeparator,
  AutocompleteTrigger,
};
