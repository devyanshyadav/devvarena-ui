'use client';

import type { MenuOptions } from '@ui-sdk/core/menu';
import {
  createMenuController,
  type MenuActionDetails,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  type MenuController,
  type MenuData,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuItems,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  Menu as SDKMenu,
} from '@ui-sdk/react/menu';
import { mergeProps } from '@ui-sdk/react/primitive';
import { cva } from 'class-variance-authority';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type Ref,
  useContext,
  useMemo,
  useState,
} from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlMinHeights,
  controlTextSizes,
  focusRing,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
  surfaceHeaderRadius,
} from '@/lib/surface-inset';
import { partClass } from '@/lib/utils';

type DropdownMenuSize = StandardControlSize;

const dropdownMenuItemVariants = cva(
  `group/dropdown-menu-item relative flex w-full min-w-0 cursor-default touch-manipulation items-center ${concentricRadius} outline-none select-none [@media(pointer:coarse)]:min-h-11 data-highlighted:bg-accent data-highlighted:text-accent-foreground group-data-sliding-highlight/dropdown-menu:[&:not([data-destructive],[data-highlight-disabled])]:data-highlighted:bg-transparent data-disabled:pointer-events-none data-disabled:opacity-50 data-pending:cursor-progress data-pending:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
  {
    variants: {
      size: {
        xs: `${controlMinHeights.xs} gap-1.5 px-2 ${controlTextSizes.xs} data-inset:ps-7 [&_svg:not([class*='size-'])]:size-3.5`,
        sm: `${controlMinHeights.sm} gap-2 px-2.5 ${controlTextSizes.sm} data-inset:ps-8 [&_svg:not([class*='size-'])]:size-4`,
        md: `${controlMinHeights.md} gap-2.5 px-2.5 ${controlTextSizes.md} data-inset:ps-9 [&_svg:not([class*='size-'])]:size-4`,
        lg: `${controlMinHeights.lg} gap-2.5 px-3 ${controlTextSizes.lg} data-inset:ps-10 [&_svg:not([class*='size-'])]:size-5`,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const dropdownMenuLabelVariants = cva('font-medium text-muted-foreground', {
  variants: {
    size: {
      xs: 'px-2 py-0.5 text-[0.6875rem] data-inset:ps-7',
      sm: 'px-2 py-1 text-xs data-inset:ps-8',
      md: 'px-2.5 py-1 text-xs data-inset:ps-9',
      lg: 'px-3 py-1.5 text-sm data-inset:ps-10',
    },
  },
  defaultVariants: { size: 'md' },
});

const dropdownMenuCheckboxEndPadding: Record<DropdownMenuSize, string> = {
  xs: 'pe-7',
  sm: 'pe-8',
  md: 'pe-9',
  lg: 'pe-10',
};

const dropdownMenuIndicatorPosition: Record<DropdownMenuSize, string> = {
  xs: 'end-2 size-3.5 [&_svg]:size-3.5',
  sm: 'end-2 size-3.5 [&_svg]:size-3.5',
  md: 'end-2.5 size-4 [&_svg]:size-4',
  lg: 'end-3 size-[1.125rem] [&_svg]:size-[1.125rem]',
};

const SizeContext = createContext<DropdownMenuSize>('md');
const SharedMenuContext = createContext(false);
const SubmenuContext = createContext<{ close: () => boolean } | null>(null);
const highlightSelector =
  '[role^="menuitem"]:not(:scope [role="menu"] *):not([data-disabled],[aria-disabled="true"],[data-destructive],[data-highlight-disabled])';
const submenuChevron = (
  <ChevronRight aria-hidden="true" className="ms-auto shrink-0 rtl:rotate-180" />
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
      className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300 motion-safe:group-data-unchecked/dropdown-menu-indicator:[stroke-dashoffset:24] motion-safe:starting:[stroke-dashoffset:24]"
    />
  </svg>
);

type DropdownMenuProps = MenuOptions & {
  children?: ReactNode;
  size?: DropdownMenuSize;
};

function DropdownMenu({
  size = 'md',
  presentation = 'auto',
  controller,
  ...props
}: DropdownMenuProps) {
  return (
    <SizeContext value={size}>
      <SharedMenuContext value={controller != null}>
        <SDKMenu {...props} controller={controller} presentation={presentation} />
      </SharedMenuContext>
    </SizeContext>
  );
}

type DropdownMenuContentProps<Payload = unknown> = ComponentProps<typeof MenuContent<Payload>> & {
  mobileTitle?: ReactNode;
  mobileBackLabel?: string;
  slidingHighlight?: boolean;
};

function DropdownMenuSurface<Payload>({
  submenu = false,
  className,
  children,
  ref,
  mobileTitle = 'Actions',
  mobileBackLabel = 'Back',
  slidingHighlight = true,
  ...props
}: DropdownMenuContentProps<Payload> & { submenu?: boolean }) {
  const Content = submenu ? MenuSubContent<Payload> : MenuContent<Payload>;
  const size = useContext(SizeContext);
  const controller = useContext(SubmenuContext);
  const shared = useContext(SharedMenuContext);
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: highlightSelector,
    activeAttribute: 'data-highlighted',
    disabled: !slidingHighlight,
  });
  const contentRef = useMemo<Ref<HTMLDivElement>>(() => {
    if (!slidingHighlight) return ref ?? null;
    return ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef;
  }, [containerRef, ref, slidingHighlight]);

  return (
    <Content
      {...props}
      ref={contentRef}
      data-size={size}
      data-sliding-highlight={slidingHighlight ? '' : undefined}
      className={partClass(
        'group/dropdown-menu not-prose relative isolate m-0 flex flex-col gap-px min-w-[min(12rem,var(--available-width,100vw))] max-w-[min(24rem,var(--available-width,100vw))] max-h-(--available-height) origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-sm outline-none [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]',
        'data-[presentation=popover]:transition-[opacity,scale,filter] data-[presentation=popover]:duration-200 data-[presentation=popover]:ease-out data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-ending-style:opacity-0 motion-safe:data-[presentation=popover]:data-starting-style:scale-95 motion-safe:data-[presentation=popover]:data-starting-style:blur-[3px] motion-safe:data-[presentation=popover]:data-ending-style:scale-[0.98] motion-safe:data-[presentation=popover]:data-ending-style:blur-[3px] motion-reduce:data-[presentation=popover]:transition-none',
        shared &&
          !submenu &&
          'motion-safe:data-[presentation=popover]:data-open:not-data-starting-style:transition-[left,top,opacity,scale,filter] motion-safe:data-[presentation=popover]:data-open:not-data-starting-style:duration-200',
        'data-[presentation=sheet]:w-full data-[presentation=sheet]:min-w-0 data-[presentation=sheet]:max-w-none data-[presentation=sheet]:px-2 data-[presentation=sheet]:has-[[data-slot=menu-content][data-nested][data-open]]:px-0 data-[presentation=sheet]:has-[[data-slot=menu-content][data-nested][data-open]]:pt-0',
        'data-[presentation=sheet]:not-data-nested:max-h-[85dvh] data-[presentation=sheet]:not-data-nested:rounded-b-none data-[presentation=sheet]:not-data-nested:border-x-0 data-[presentation=sheet]:not-data-nested:border-b-0 data-[presentation=sheet]:not-data-nested:pb-[max(0.5rem,env(safe-area-inset-bottom))]',
        'data-[presentation=sheet]:data-nested:rounded-none data-[presentation=sheet]:data-nested:border-0 data-[presentation=sheet]:data-nested:bg-transparent data-[presentation=sheet]:data-nested:pb-0 data-[presentation=sheet]:data-nested:shadow-none',
        'motion-safe:data-[presentation=sheet]:data-nested:data-open:transition-[opacity,translate] motion-safe:data-[presentation=sheet]:data-nested:duration-180 motion-safe:data-[presentation=sheet]:data-nested:ease-out motion-safe:data-[presentation=sheet]:data-nested:data-open:starting:opacity-0 motion-safe:data-[presentation=sheet]:data-nested:data-open:ltr:starting:translate-x-3 motion-safe:data-[presentation=sheet]:data-nested:data-open:rtl:starting:-translate-x-3',
        className,
      )}
    >
      {(state) => (
        <>
          {state.presentation === 'sheet' && (
            <div className={`relative mb-1 ${surfaceHeaderRadius} bg-popover px-3 py-3`}>
              {submenu && controller ? (
                <MenuItem
                  closeOnSelect={false}
                  onSelect={(event) => {
                    event.preventDefault();
                    controller.close();
                  }}
                  data-highlight-disabled=""
                  aria-label={mobileBackLabel}
                  className={`flex min-h-11 touch-manipulation items-center gap-2 ${concentricRadius} text-sm font-semibold ${focusRing}`}
                >
                  <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
                  {mobileTitle}
                </MenuItem>
              ) : (
                <p className="m-0 break-words text-base font-semibold">{mobileTitle}</p>
              )}
              <Separator className="absolute inset-x-1 bottom-0 w-auto" />
            </div>
          )}
          {slidingHighlight && (
            <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
          )}
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </Content>
  );
}

type DropdownMenuTriggerProps = ComponentProps<typeof MenuTrigger> & {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
};

function DropdownMenuTrigger({
  variant = 'secondary',
  size,
  className,
  ...props
}: DropdownMenuTriggerProps) {
  const contextSize = useContext(SizeContext);
  return (
    <MenuTrigger
      {...props}
      data-size={size ?? contextSize}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size: size ?? contextSize }), className)}
    />
  );
}

function DropdownMenuContent<Payload = unknown>({
  sideOffset = 4,
  align = 'start',
  ...props
}: DropdownMenuContentProps<Payload>) {
  return <DropdownMenuSurface {...props} sideOffset={sideOffset} align={align} />;
}

function DropdownMenuSubContent<Payload = unknown>({
  sideOffset = 4,
  ...props
}: DropdownMenuContentProps<Payload>) {
  return <DropdownMenuSurface {...props} submenu sideOffset={sideOffset} />;
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: ComponentProps<typeof MenuGroupLabel> & { inset?: boolean }) {
  const size = useContext(SizeContext);
  return (
    <MenuGroupLabel
      {...props}
      data-inset={inset || undefined}
      className={partClass(dropdownMenuLabelVariants({ size }), className)}
    />
  );
}

function DropdownMenuItem({
  className,
  inset,
  ...props
}: ComponentProps<typeof MenuItem> & { inset?: boolean }) {
  const size = useContext(SizeContext);
  return (
    <MenuItem
      {...props}
      data-inset={inset || undefined}
      className={partClass(
        dropdownMenuItemVariants({ size }),
        'data-destructive:text-destructive data-destructive:data-highlighted:bg-destructive/10 data-destructive:data-highlighted:text-destructive',
        className,
      )}
    />
  );
}

function DropdownMenuSub({ controller, ...props }: ComponentProps<typeof MenuSub>) {
  const [fallback] = useState(() => createMenuController());
  const submenuController = controller ?? fallback;
  return (
    <SubmenuContext value={submenuController}>
      <MenuSub {...props} controller={submenuController} />
    </SubmenuContext>
  );
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: ComponentProps<typeof MenuSubTrigger> & { inset?: boolean }) {
  const size = useContext(SizeContext);
  return (
    <MenuSubTrigger
      {...props}
      data-inset={inset || undefined}
      className={partClass(
        dropdownMenuItemVariants({ size }),
        'data-open:not-data-highlighted:bg-accent data-open:text-accent-foreground in-data-[presentation=sheet]:data-open:hidden',
        className,
      )}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          {submenuChevron}
        </>
      )}
    </MenuSubTrigger>
  );
}

function DropdownMenuCheckboxItem({
  className,
  inset,
  ...props
}: ComponentProps<typeof MenuCheckboxItem> & { inset?: boolean }) {
  const size = useContext(SizeContext);
  return (
    <MenuCheckboxItem
      {...props}
      data-inset={inset || undefined}
      className={partClass(
        dropdownMenuItemVariants({ size }),
        dropdownMenuCheckboxEndPadding[size],
        className,
      )}
    />
  );
}

function DropdownMenuRadioItem({
  className,
  inset,
  ...props
}: ComponentProps<typeof MenuRadioItem> & { inset?: boolean }) {
  const size = useContext(SizeContext);
  return (
    <MenuRadioItem
      {...props}
      data-inset={inset || undefined}
      className={partClass(
        dropdownMenuItemVariants({ size }),
        dropdownMenuCheckboxEndPadding[size],
        className,
      )}
    />
  );
}

function DropdownMenuItemIndicator({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuItemIndicator>) {
  const size = useContext(SizeContext);
  return (
    <MenuItemIndicator
      {...props}
      aria-hidden="true"
      className={partClass(
        'group/dropdown-menu-indicator pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center justify-center text-primary',
        dropdownMenuIndicatorPosition[size],
        className,
      )}
    >
      {children ?? CHECK_INDICATOR}
    </MenuItemIndicator>
  );
}

function DropdownMenuItemIcon({ className, ...props }: ComponentProps<typeof MenuItemIcon>) {
  return (
    <MenuItemIcon
      {...props}
      className={partClass(
        'shrink-0 text-muted-foreground group-data-destructive/dropdown-menu-item:text-destructive',
        className,
      )}
    />
  );
}

function DropdownMenuShortcut({ className, ...props }: ComponentProps<typeof MenuShortcut>) {
  return (
    <MenuShortcut
      {...props}
      className={partClass('ms-auto text-xs tracking-widest text-muted-foreground', className)}
    />
  );
}

function DropdownMenuSeparator({
  render = <Separator />,
  className,
  ...props
}: ComponentProps<typeof MenuSeparator>) {
  return <MenuSeparator {...props} render={render} className={partClass('my-1', className)} />;
}

export {
  createMenuController,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItemIcon,
  DropdownMenuItemIndicator,
  DropdownMenuLabel,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  type DropdownMenuSize,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  type MenuActionDetails,
  MenuContextTrigger as DropdownMenuContextTrigger,
  type MenuController,
  type MenuData,
  MenuGroup as DropdownMenuGroup,
  MenuItems as DropdownMenuItems,
  MenuRadioGroup as DropdownMenuRadioGroup,
};
