'use client';

import { createAutoScroll } from '@ui-sdk/core';
import type { SelectOptions } from '@ui-sdk/core/select';
import { mergeProps } from '@ui-sdk/react/primitive';
import {
  createSelectController,
  type ListData,
  Select as SDKSelect,
  SelectArrow as SDKSelectArrow,
  SelectClear as SDKSelectClear,
  SelectContent as SDKSelectContent,
  SelectGroup as SDKSelectGroup,
  SelectGroupLabel as SDKSelectGroupLabel,
  SelectInput as SDKSelectInput,
  SelectItem as SDKSelectItem,
  SelectItemIcon as SDKSelectItemIcon,
  SelectItemIndicator as SDKSelectItemIndicator,
  SelectItemText as SDKSelectItemText,
  SelectLabel as SDKSelectLabel,
  SelectList as SDKSelectList,
  SelectSelectAll as SDKSelectSelectAll,
  SelectSeparator as SDKSelectSeparator,
  SelectStatus as SDKSelectStatus,
  SelectTrigger as SDKSelectTrigger,
  SelectValue as SDKSelectValue,
  SelectValueIcon as SDKSelectValueIcon,
  type SelectController,
  SelectEmpty,
  SelectItems,
  type SelectOpenChangeReason,
  type SelectValueChangeReason,
} from '@ui-sdk/react/select';
import { cva } from 'class-variance-authority';
import { ChevronDown, X } from 'lucide-react';
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type Ref,
  useContext,
  useId,
  useMemo,
} from 'react';
import { Badge } from '@/components/library/badge';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { Input } from '@/components/library/input';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { ValueTransition } from '@/hooks/use-value-transition';
import {
  concentricRadius,
  controlMinHeights,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type SelectMenuSize = StandardControlSize;

const selectItemDescriptionStyles =
  '[&:has([data-slot=select-item-description])]:min-h-0 [&:has([data-slot=select-item-description])]:items-start [&:has([data-slot=select-item-description])]:gap-x-2 [&:has([data-slot=select-item-description])]:gap-y-0 [&:has([data-slot=select-item-description])_[data-slot=select-item-icon]]:self-start [&:has([data-slot=select-item-description])_[data-slot=select-item-description]]:leading-snug [&:has([data-slot=select-item-description])_[data-slot=select-item-indicator]]:translate-y-0';

const selectItemVariants = cva(
  `relative flex w-full min-w-0 cursor-default touch-manipulation items-center ${concentricRadius} outline-none select-none [@media(pointer:coarse)]:min-h-11 [&[data-selected]]:bg-accent [&[data-selected]]:text-accent-foreground [&[data-selected]]:font-medium group-not-data-sliding-highlight/select-list:data-highlighted:not-data-selected:bg-accent [&[data-highlighted]:not([data-selected])]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-40`,
  {
    variants: {
      size: {
        xs: `${controlMinHeights.xs} gap-1.5 px-2 ${controlTextSizes.xs} pe-7 [&_[data-slot=select-item-text]]:leading-4 [&:has([data-slot=select-item-icon])]:grid-cols-[1rem_minmax(0,1fr)] [&_[data-slot=select-item-icon]]:size-4 [&_[data-slot=select-item-icon]_svg]:size-3.5 [&_[data-slot=select-item-description]]:text-xs [&:has([data-slot=select-item-description])]:py-1 [&:has([data-slot=select-item-description])_[data-slot=select-item-indicator]]:top-2.5 ${selectItemDescriptionStyles}`,
        sm: `${controlMinHeights.sm} gap-2 px-2.5 ${controlTextSizes.sm} pe-8 [&_[data-slot=select-item-text]]:leading-4 [&:has([data-slot=select-item-icon])]:grid-cols-[1rem_minmax(0,1fr)] [&_[data-slot=select-item-icon]]:size-4 [&_[data-slot=select-item-icon]_svg]:size-3.5 [&_[data-slot=select-item-description]]:text-xs [&:has([data-slot=select-item-description])]:py-1 [&:has([data-slot=select-item-description])_[data-slot=select-item-indicator]]:top-2.5 ${selectItemDescriptionStyles}`,
        md: `${controlMinHeights.md} gap-2 px-2.5 ${controlTextSizes.md} pe-9 [&_[data-slot=select-item-text]]:leading-5 [&:has([data-slot=select-item-icon])]:grid-cols-[1.125rem_minmax(0,1fr)] [&_[data-slot=select-item-icon]]:size-[1.125rem] [&_[data-slot=select-item-icon]_svg]:size-4 [&_[data-slot=select-item-description]]:text-xs [&:has([data-slot=select-item-description])]:py-1.5 [&:has([data-slot=select-item-description])_[data-slot=select-item-indicator]]:top-3 ${selectItemDescriptionStyles}`,
        lg: `${controlMinHeights.lg} gap-2.5 px-3 ${controlTextSizes.lg} pe-10 [&_[data-slot=select-item-text]]:leading-6 [&:has([data-slot=select-item-icon])]:grid-cols-[1.25rem_minmax(0,1fr)] [&_[data-slot=select-item-icon]]:size-5 [&_[data-slot=select-item-icon]_svg]:size-4 [&_[data-slot=select-item-description]]:text-sm [&:has([data-slot=select-item-description])]:py-2 [&:has([data-slot=select-item-description])_[data-slot=select-item-indicator]]:top-3.5 ${selectItemDescriptionStyles}`,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const selectItemIndicatorVariants = cva(
  'group/select-item-indicator pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center justify-center text-primary',
  {
    variants: {
      size: {
        xs: 'end-2 size-3.5 [&_svg]:size-3.5',
        sm: 'end-2 size-3.5 [&_svg]:size-3.5',
        md: 'end-2.5 size-4 [&_svg]:size-4',
        lg: 'end-3 size-[1.125rem] [&_svg]:size-[1.125rem]',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const selectGroupLabelVariants = cva('font-medium text-muted-foreground', {
  variants: {
    size: {
      xs: 'px-2 py-1 text-xs',
      sm: 'px-2 py-1 text-xs',
      md: 'px-2.5 py-1.5 text-xs',
      lg: 'px-3 py-2 text-sm',
    },
  },
  defaultVariants: { size: 'md' },
});

const TRIGGER_CHEVRON = (
  <ChevronDown
    aria-hidden="true"
    className="ms-auto shrink-0 text-muted-foreground transition-transform duration-150 group-data-open/select:rotate-180 motion-reduce:transition-none"
  />
);

const CHECK_INDICATOR = (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path
      fill="none"
      stroke="currentColor"
      strokeDasharray={24}
      strokeDashoffset={0}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.9}
      d="M5 11L11 17L21 7"
      className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300 motion-safe:group-[:not([data-selected])]/select-item-indicator:[stroke-dashoffset:24] motion-safe:starting:[stroke-dashoffset:24]"
    />
  </svg>
);

const HIGHLIGHT_SELECTOR =
  ':is([data-slot="select-item"],[data-slot="select-select-all"]):not([data-disabled]):not([aria-disabled="true"])';

const hoverScrollEdge = 24;

function bindSelectHoverScroll(content: HTMLDivElement | null) {
  if (!content) return;

  let viewport: HTMLElement | null = null;
  let dir = 0;
  const canScroll = () => {
    if (
      !viewport ||
      !dir ||
      !('open' in content.dataset) ||
      content.dataset.presentation !== 'popover'
    ) {
      return false;
    }
    const { scrollTop, scrollHeight, clientHeight } = viewport;
    return dir < 0 ? scrollTop > 1 : scrollTop + clientHeight < scrollHeight - 1;
  };

  const scroll = createAutoScroll({
    edge: hoverScrollEdge,
    onScroll: () => !canScroll() && scroll.stop(),
  });

  const events = new AbortController();
  const { signal } = events;
  content.addEventListener(
    'pointermove',
    ({ pointerType, clientX, clientY }) => {
      if (pointerType !== 'mouse') return;
      viewport = content.querySelector<HTMLElement>('[data-slot=select-list]') ?? content;
      const { top, bottom } = viewport.getBoundingClientRect();
      const up = clientY >= top && clientY - top < hoverScrollEdge;
      const down = clientY <= bottom && bottom - clientY < hoverScrollEdge;
      dir = up ? -1 : down ? 1 : 0;
      if (!canScroll()) return scroll.stop();
      scroll.update(clientX, clientY);
    },
    { signal },
  );
  content.addEventListener('pointerleave', scroll.stop, { signal });
  content.addEventListener('pointercancel', scroll.stop, { signal });

  return () => {
    events.abort();
    scroll.stop();
  };
}

const PopupStyleContext = createContext<'floating' | 'joined'>('floating');

const SelectSizeContext = createContext<SelectMenuSize>('md');

type SelectProps<Value = string, Multiple extends boolean | undefined = false> = SelectOptions<
  Value,
  Multiple
> & {
  children?: ReactNode;
  popupStyle?: 'floating' | 'joined';
  /** Uses an adaptive sheet on small touch screens unless presentation is set explicitly. */
  /** Scales the trigger and list at every breakpoint (Button heights). */
  size?: SelectMenuSize;
};

function Select<Value = string, Multiple extends boolean | undefined = false>({
  popupStyle = 'floating',
  size = 'md',
  presentation = 'auto',
  ...props
}: SelectProps<Value, Multiple>) {
  // Removing wrapper props through rest destructuring loses the SDK's conditional multiple type.
  const selectOptions = { ...props, presentation } as SelectOptions<Value, Multiple>;

  return (
    <PopupStyleContext.Provider value={popupStyle}>
      <SelectSizeContext.Provider value={size}>
        <SDKSelect<Value, Multiple> {...selectOptions} />
      </SelectSizeContext.Provider>
    </PopupStyleContext.Provider>
  );
}

function SelectField({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="select"
      className={cn('group/control relative w-full min-w-0 max-w-sm', className)}
    />
  );
}

type SelectLabelProps = ComponentProps<typeof SDKSelectLabel> & {
  placement?: 'above' | 'floating' | 'inset';
};

function SelectLabel({ className, placement = 'above', ...props }: SelectLabelProps) {
  return (
    <SDKSelectLabel
      {...props}
      className={partClass(
        'block w-fit max-w-full break-words text-sm font-medium leading-5 text-foreground group-has-[[aria-invalid=true]]/control:text-destructive group-has-[[data-invalid]]/control:text-destructive',
        placement === 'above' && 'mb-2',
        placement === 'floating' &&
          'pointer-events-none absolute start-3 top-0 z-10 -translate-y-1/2 backdrop-blur-xs px-1 text-xs leading-4 text-muted-foreground',
        placement === 'inset' &&
          'pointer-events-none absolute start-3 top-2 z-10 max-w-[calc(100%-3rem)] text-xs leading-4 text-muted-foreground',
        className,
      )}
    />
  );
}

type SelectTriggerProps = Omit<ComponentProps<typeof SDKSelectTrigger>, 'children'> & {
  children?: ReactNode;
  variant?: ButtonProps['variant'];
  size?: StandardControlSize;
  /** Taller trigger for an inset field label; list density follows `Select` `size`. */
  inset?: boolean;
};

function SelectTrigger({
  className,
  children,
  inset = false,
  size,
  variant = 'secondary',
  ...props
}: SelectTriggerProps) {
  const popupStyle = useContext(PopupStyleContext);
  const menuSize = useContext(SelectSizeContext);
  const triggerSize = size ?? menuSize;

  return (
    <SDKSelectTrigger
      {...props}
      data-size={triggerSize}
      data-variant={variant}
      data-inset={inset || undefined}
      className={partClass(
        buttonVariants({ variant, size: triggerSize }),
        'group/select w-full min-w-0 justify-start text-start',
        inset && 'h-auto min-h-14 pt-6 pb-2',
        popupStyle === 'joined' &&
          'data-open:[&:has(+[data-presentation=popover][data-side=bottom])]:rounded-b-none data-open:[&:has(+[data-presentation=popover][data-side=top])]:rounded-t-none',
        className,
      )}
    >
      {children}
      {TRIGGER_CHEVRON}
    </SDKSelectTrigger>
  );
}

function SelectValue({
  animated = true,
  className,
  maxLabels,
  getMoreLabel,
  render,
  children,
  ...props
}: ComponentProps<typeof SDKSelectValue> & { animated?: boolean }) {
  const useDefaultRender = children == null && !render && !getMoreLabel;
  const useBadge = maxLabels != null && useDefaultRender;
  const limit = Math.max(0, Math.floor(maxLabels ?? 0));

  return (
    <SDKSelectValue
      {...props}
      maxLabels={maxLabels}
      getMoreLabel={getMoreLabel}
      className={partClass(
        'flex min-w-0 flex-1 break-words text-start [overflow-wrap:anywhere] data-placeholder:text-muted-foreground',
        className,
      )}
      render={
        useDefaultRender
          ? ({ children: label, className: valueClassName, ...valueProps }, { labels }) => {
              if (useBadge) {
                const remaining = labels.length - limit;
                if (remaining > 0) {
                  const visible = labels.slice(0, limit).join(', ');
                  return (
                    <span {...valueProps} className={cn('items-center gap-1.5', valueClassName)}>
                      {visible && (
                        <span className="min-w-0 truncate">
                          <ValueTransition value={visible} enabled={animated} />
                        </span>
                      )}
                      <Badge aria-hidden="true" size="sm" className="shrink-0">
                        <ValueTransition value={`+${remaining}`} enabled={animated} />
                      </Badge>
                      <span className="sr-only">
                        {visible ? ` and ${remaining} more selected` : `${remaining} selected`}
                      </span>
                    </span>
                  );
                }
              }

              return (
                <span {...valueProps} className={valueClassName}>
                  {typeof label === 'string' || typeof label === 'number' ? (
                    <ValueTransition value={label} enabled={animated} />
                  ) : (
                    label
                  )}
                </span>
              );
            }
          : render
      }
    >
      {children}
    </SDKSelectValue>
  );
}

type SelectContentProps = Omit<ComponentProps<typeof SDKSelectContent>, 'children'> & {
  children?: ReactNode;
  slidingHighlight?: boolean;
  mobileTitle?: ReactNode;
};

function SelectContent({
  className,
  children,
  slidingHighlight = true,
  mobileTitle = 'Choose an option',
  side = 'bottom',
  align = 'center',
  sideOffset,
  alignItemWithTrigger = false,
  ref,
  ...props
}: SelectContentProps) {
  const popupStyle = useContext(PopupStyleContext);
  const menuSize = useContext(SelectSizeContext);
  const animateDropdown = !alignItemWithTrigger;

  const highlight = slidingHighlight;
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: HIGHLIGHT_SELECTOR,
    activeAttribute: 'data-highlighted',
    disabled: !highlight,
  });
  const contentRef = useMemo<Ref<HTMLDivElement>>(
    () =>
      mergeProps(
        { ref: bindSelectHoverScroll },
        highlight ? { ref: containerRef } : {},
        ref ? { ref } : {},
      ).ref,
    [containerRef, highlight, ref],
  );

  const scroller =
    'group/select-list relative isolate min-h-0 overflow-y-auto overscroll-contain p-1 [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] gap-px';
  return (
    <SDKSelectContent
      {...props}
      ref={contentRef}
      data-size={menuSize}
      data-variant={popupStyle}
      data-sliding-highlight={highlight ? '' : undefined}
      side={side}
      align={align}
      sideOffset={sideOffset ?? (popupStyle === 'joined' ? 0 : 4)}
      alignItemWithTrigger={alignItemWithTrigger}
      className={partClass(
        'group/select-content not-prose isolate m-0 flex flex-col max-h-[min(18rem,var(--available-height,18rem))] w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-lg border border-border bg-popover text-popover-foreground shadow-sm outline-none',
        scroller,
        '[&_[data-slot=select-empty]:empty]:hidden [&_[data-slot=select-empty]:not(:empty)]:px-3 [&_[data-slot=select-empty]:not(:empty)]:py-2 [&_[data-slot=select-empty]:not(:empty)]:text-xs [&_[data-slot=select-empty]:not(:empty)]:text-muted-foreground',
        'has-[[data-slot=select-list]]:overflow-hidden data-[presentation=sheet]:pb-[max(0.5rem,env(safe-area-inset-bottom))]',
        'data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:border-x-0 data-[presentation=sheet]:border-b-0',
        animateDropdown &&
          'data-[presentation=popover]:transition-[opacity,scale,filter] data-[presentation=popover]:duration-200 data-[presentation=popover]:ease-out data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-ending-style:opacity-0 motion-safe:data-[presentation=popover]:data-starting-style:blur-[3px] motion-safe:data-[presentation=popover]:data-ending-style:blur-[3px] motion-reduce:data-[presentation=popover]:transition-none',
        animateDropdown &&
          popupStyle === 'floating' &&
          'motion-safe:data-[presentation=popover]:data-starting-style:scale-95 motion-safe:data-[presentation=popover]:data-ending-style:scale-[0.98]',
        popupStyle === 'joined' &&
          'data-[presentation=popover]:data-[side=bottom]:rounded-t-none data-[presentation=popover]:data-[side=top]:rounded-b-none',
        className,
      )}
    >
      <div className="relative mx-1 mt-1 hidden shrink-0 px-3 py-3 group-data-[presentation=sheet]/select-content:block">
        <p className="m-0 break-words text-base font-semibold leading-6">{mobileTitle}</p>
        <Separator className="absolute inset-x-1 bottom-0 w-auto" />
      </div>
      {highlight && (
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
      )}
      {children ?? <SelectList />}
    </SDKSelectContent>
  );
}

function SelectGroup({ className, ...props }: ComponentProps<typeof SDKSelectGroup>) {
  return <SDKSelectGroup {...props} className={partClass('scroll-my-1 p-1', className)} />;
}

type SelectGroupLabelProps = ComponentProps<typeof SDKSelectGroupLabel>;

function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  const menuSize = useContext(SelectSizeContext);
  return (
    <SDKSelectGroupLabel
      {...props}
      className={partClass(selectGroupLabelVariants({ size: menuSize }), className)}
    />
  );
}

type SelectItemProps<Value = string> = Omit<
  ComponentProps<typeof SDKSelectItem<Value>>,
  'children'
> & {
  children?: ReactNode;
  icon?: ReactNode;
  description?: ReactNode;
};

function SelectItemWithDescription<Value>({
  description,
  describedBy,
  children,
  ...props
}: SelectItemProps<Value> & { describedBy?: string }) {
  const id = useId();
  const descId = `${id}-description`;
  return (
    <SelectItemBase
      {...props}
      aria-describedby={describedBy ? `${describedBy} ${descId}` : descId}
      descriptionNode={
        <span
          id={descId}
          data-slot="select-item-description"
          className="block min-w-0 break-words leading-relaxed text-muted-foreground"
        >
          {description}
        </span>
      }
    >
      {children}
    </SelectItemBase>
  );
}

function SelectItemBase<Value>({
  className,
  children,
  icon,
  descriptionNode,
  ...props
}: Omit<SelectItemProps<Value>, 'description'> & { descriptionNode?: ReactNode }) {
  const menuSize = useContext(SelectSizeContext);
  const hasDescription = descriptionNode != null;
  return (
    <SDKSelectItem
      {...props}
      data-size={menuSize}
      className={partClass(
        selectItemVariants({ size: menuSize }),
        hasDescription && 'grid',
        hasDescription && 'not-has-[[data-slot=select-item-icon]]:grid-cols-1',
        className,
      )}
    >
      {icon != null && (
        <SelectItemIcon
          aria-hidden="true"
          className={cn(
            'flex shrink-0 items-center justify-center text-muted-foreground',
            hasDescription && 'row-span-2',
          )}
        >
          {icon}
        </SelectItemIcon>
      )}
      {children}
      {descriptionNode}
    </SDKSelectItem>
  );
}

function SelectItem<Value = string>({
  description,
  'aria-describedby': describedBy,
  ...props
}: SelectItemProps<Value>) {
  if (description != null && description !== false) {
    return (
      <SelectItemWithDescription {...props} description={description} describedBy={describedBy} />
    );
  }
  return <SelectItemBase {...props} aria-describedby={describedBy} />;
}

type SelectItemIndicatorProps = ComponentProps<typeof SDKSelectItemIndicator>;

/** Visual selected marker; the primitive controls visibility and option semantics. */
function SelectItemIndicator({ className, children, ...props }: SelectItemIndicatorProps) {
  const menuSize = useContext(SelectSizeContext);
  return (
    <SDKSelectItemIndicator
      {...props}
      aria-hidden="true"
      className={partClass(selectItemIndicatorVariants({ size: menuSize }), className)}
    >
      {children ?? CHECK_INDICATOR}
    </SDKSelectItemIndicator>
  );
}

function SelectDescription({
  className,
  invalid = false,
  ...props
}: ComponentProps<'p'> & { invalid?: boolean }) {
  return (
    <p
      {...props}
      data-slot="select-description"
      className={cn(
        'm-0 mt-1 break-words text-xs leading-relaxed',
        invalid ? 'text-destructive' : 'text-muted-foreground',
        className,
      )}
    />
  );
}

const SelectValueIcon = SDKSelectValueIcon;

function SelectInput({
  render = <Input variant="outline" containerProps={{ className: 'p-2 shrink-0' }} />,
  ...props
}: ComponentProps<typeof SDKSelectInput>) {
  return <SDKSelectInput {...props} render={render} />;
}

const selectMessage = 'shrink-0 px-3 py-2 text-xs text-muted-foreground';

function SelectStatus({ className, ...props }: ComponentProps<typeof SDKSelectStatus>) {
  return <SDKSelectStatus {...props} className={partClass(selectMessage, className)} />;
}

type SelectClearProps = ComponentProps<typeof SDKSelectClear> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

const clearIcon = <X aria-hidden="true" />;

function SelectClear({
  variant = 'ghost',
  size = 'icon-xs',
  children,
  'aria-label': label = children == null ? 'Clear selection' : undefined,
  className,
  ...props
}: SelectClearProps) {
  return (
    <SDKSelectClear
      {...props}
      aria-label={label}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size: size }), className)}
    >
      {children ?? clearIcon}
    </SDKSelectClear>
  );
}

function SelectSelectAll({ className, ...props }: ComponentProps<typeof SDKSelectSelectAll>) {
  return (
    <SDKSelectSelectAll
      {...props}
      className={partClass(
        `relative flex min-h-9 cursor-default select-none items-center ${concentricRadius} px-2.5 text-sm group-not-data-sliding-highlight/select-list:data-highlighted:bg-accent data-disabled:opacity-40 data-checked:font-semibold ${focusRing}`,
        className,
      )}
    />
  );
}

function SelectList({ className, ...props }: ComponentProps<typeof SDKSelectList>) {
  return (
    <SDKSelectList
      {...props}
      className={partClass(
        'scroll-fade min-h-0 overflow-y-auto overscroll-contain p-1 [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] group-data-[presentation=sheet]/select-content:px-2',
        '[&_[data-slot=select-item]:not([data-size])]:relative [&_[data-slot=select-item]:not([data-size])]:z-10 [&_[data-slot=select-item]:not([data-size])]:rounded-[max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.25rem)))] [&_[data-slot=select-item]:not([data-size])]:px-2.5 [&_[data-slot=select-item]:not([data-size])]:py-2 [&_[data-slot=select-item]:not([data-size])]:text-sm [&_[data-slot=select-item]:not([data-size])[data-selected]]:bg-accent [&_[data-slot=select-item]:not([data-size])[data-selected]]:font-medium [&_[data-slot=select-item]:not([data-size])[data-selected]]:text-accent-foreground group-not-data-sliding-highlight/select-list:[&_[data-slot=select-item]:not([data-size])[data-highlighted]:not([data-selected])]:bg-accent [&_[data-slot=select-item]:not([data-size])[data-highlighted]]:text-accent-foreground [&_[data-slot=select-item][data-disabled]]:opacity-40',
        className,
      )}
    />
  );
}

function SelectItemText({ className, ...props }: ComponentProps<typeof SDKSelectItemText>) {
  return (
    <SDKSelectItemText
      {...props}
      className={partClass('min-w-0 flex-1 break-words [overflow-wrap:anywhere]', className)}
    />
  );
}

function SelectItemIcon({ className, ...props }: ComponentProps<typeof SDKSelectItemIcon>) {
  return (
    <SDKSelectItemIcon
      {...props}
      className={partClass(
        'flex shrink-0 items-center justify-center text-muted-foreground',
        className,
      )}
    />
  );
}

function SelectSeparator({
  className,
  render = <Separator />,
  ...props
}: ComponentProps<typeof SDKSelectSeparator>) {
  return <SDKSelectSeparator {...props} render={render} className={partClass('my-1', className)} />;
}

function SelectArrow({ className, ...props }: ComponentProps<typeof SDKSelectArrow>) {
  return (
    <SDKSelectArrow
      {...props}
      className={partClass(
        'pointer-events-none size-2 rotate-45 border border-border bg-popover',
        className,
      )}
    />
  );
}

export {
  createSelectController,
  type ListData,
  Select,
  SelectArrow,
  SelectClear,
  SelectContent,
  type SelectController,
  SelectDescription,
  SelectEmpty,
  SelectField,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectItemIcon,
  SelectItemIndicator,
  SelectItems,
  SelectItemText,
  SelectLabel,
  SelectList,
  type SelectMenuSize,
  type SelectOpenChangeReason,
  SelectSelectAll,
  SelectSeparator,
  SelectStatus,
  SelectTrigger,
  SelectValue,
  type SelectValueChangeReason,
  SelectValueIcon,
};
