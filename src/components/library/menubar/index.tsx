'use client';

import { MenuTrigger } from '@ui-sdk/react/menu';
import { Menubar as SDKMenubar } from '@ui-sdk/react/menubar';
import { mergeProps } from '@ui-sdk/react/primitive';
import { cva } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext, useMemo } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlHeights,
  controlMinHeights,
  partClass,
  type StandardControlSize,
  slidingHighlight,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type MenubarOrientation = NonNullable<ComponentProps<typeof SDKMenubar>['orientation']>;

const MenubarContext = createContext<{
  size: StandardControlSize;
  orientation: MenubarOrientation;
}>({ size: 'md', orientation: 'horizontal' });

const menubarVariants = cva(
  [
    'not-prose relative isolate inline-flex w-fit max-w-full shrink-0 items-stretch gap-0.5',
    'rounded-lg border border-border bg-background p-0.5 text-foreground shadow-sm [--concentric-inset:0.125rem]',
    'data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
  ],
  {
    variants: {
      size: {
        xs: controlHeights.xs,
        sm: controlHeights.sm,
        md: controlHeights.md,
        lg: controlHeights.lg,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

type MenubarProps = ComponentProps<typeof SDKMenubar> & {
  size?: StandardControlSize;
};

type MenubarTriggerProps = ComponentProps<typeof MenuTrigger> & {
  size?: StandardControlSize;
  variant?: ButtonProps['variant'];
};

function Menubar({
  size = 'md',
  orientation = 'horizontal',
  className,
  children,
  ref,
  disabled,
  ...props
}: MenubarProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot=menu-trigger]:not([aria-disabled=true]):not([data-open])',
    disabled,
  });
  const barRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );
  const contextValue = useMemo(() => ({ size, orientation }), [size, orientation]);

  return (
    <MenubarContext value={contextValue}>
      <SDKMenubar
        {...props}
        ref={barRef}
        orientation={orientation}
        disabled={disabled}
        data-size={size}
        className={partClass(menubarVariants({ size }), className)}
      >
        {(state) => (
          <>
            <span aria-hidden="true" className={slidingHighlight} style={highlightStyle} />
            {typeof children === 'function' ? children(state) : children}
          </>
        )}
      </SDKMenubar>
    </MenubarContext>
  );
}

function MenubarTrigger({
  size: sizeProp,
  variant = 'ghost',
  className,
  ...props
}: MenubarTriggerProps) {
  const { size: barSize, orientation } = useContext(MenubarContext);
  const size = sizeProp ?? barSize;
  return (
    <MenuTrigger
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(
        buttonVariants({ size, variant }),
        concentricRadius,
        'relative z-10 h-full min-h-0 justify-start',
        orientation === 'vertical' && cn('h-auto w-full', controlMinHeights[size]),
        variant === 'ghost' && 'hover:bg-transparent data-open:bg-muted',
        className,
      )}
    />
  );
}

export { createMenubarController, type MenubarController } from '@ui-sdk/react/menubar';
export {
  DropdownMenu as MenubarMenu,
  DropdownMenuCheckboxItem as MenubarCheckboxItem,
  DropdownMenuContent as MenubarContent,
  DropdownMenuItem as MenubarItem,
  DropdownMenuItemIndicator as MenubarItemIndicator,
  DropdownMenuLabel as MenubarLabel,
  DropdownMenuRadioGroup as MenubarRadioGroup,
  DropdownMenuRadioItem as MenubarRadioItem,
  DropdownMenuSeparator as MenubarSeparator,
  DropdownMenuShortcut as MenubarShortcut,
  DropdownMenuSub as MenubarSub,
  DropdownMenuSubContent as MenubarSubContent,
  DropdownMenuSubTrigger as MenubarSubTrigger,
} from '@/components/library/dropdown-menu';
export { Menubar, type MenubarProps, MenubarTrigger, type MenubarTriggerProps };
