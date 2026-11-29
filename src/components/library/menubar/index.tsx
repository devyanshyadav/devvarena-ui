'use client';

import { MenuTrigger } from '@ui-sdk/react/menu';
import { Menubar as SDKMenubar } from '@ui-sdk/react/menubar';
import { mergeProps } from '@ui-sdk/react/primitive';
import { type ComponentProps, useMemo } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { concentricRadius, partClass, slidingHighlight } from '@/lib/devvarena-ui';

type MenubarProps = ComponentProps<typeof SDKMenubar>;
type MenubarTriggerProps = ComponentProps<typeof MenuTrigger> & {
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
};

function Menubar({ className, children, ref, disabled, ...props }: MenubarProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot=menu-trigger]:not([aria-disabled=true]):not([data-open])',
    disabled,
  });
  const barRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <SDKMenubar
      {...props}
      ref={barRef}
      disabled={disabled}
      className={partClass(
        'not-prose relative isolate inline-flex max-w-full flex-wrap gap-1 rounded-lg border border-border bg-background p-1 text-foreground shadow-sm [--concentric-inset:0.25rem] data-[orientation=vertical]:flex-col',
        className,
      )}
    >
      {(state) => (
        <>
          <span aria-hidden="true" className={slidingHighlight} style={highlightStyle} />
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKMenubar>
  );
}

function MenubarTrigger({
  size = 'md',
  variant = 'ghost',
  className,
  ...props
}: MenubarTriggerProps) {
  return (
    <MenuTrigger
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(
        buttonVariants({ size, variant }),
        concentricRadius,
        'relative z-10 justify-start',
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
