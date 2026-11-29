'use client';

import { mergeProps } from '@ui-sdk/react/primitive';
import {
  TriggerMenuContent as SDKTriggerMenuContent,
  TriggerMenuEmpty as SDKTriggerMenuEmpty,
  TriggerMenuGroup as SDKTriggerMenuGroup,
  TriggerMenuGroupLabel as SDKTriggerMenuGroupLabel,
  TriggerMenuHint as SDKTriggerMenuHint,
  TriggerMenuInput as SDKTriggerMenuInput,
  TriggerMenuItem as SDKTriggerMenuItem,
  TriggerMenuList as SDKTriggerMenuList,
  TriggerMenuSeparator as SDKTriggerMenuSeparator,
  TriggerMenuStatus as SDKTriggerMenuStatus,
  TriggerMenuItemIcon,
} from '@ui-sdk/react/trigger-menu';
import { type ComponentProps, type ReactNode, useMemo } from 'react';
import { EditorLabelLayout, type EditorLabelProps } from '@/components/library/label/editor-label';
import { Separator } from '@/components/library/separator';
import { textareaVariants } from '@/components/library/textarea';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlTextSizes,
  partClass,
  type StandardControlSize,
  slidingHighlight,
  type textFieldSurfaces,
} from '@/lib/devvarena-ui';

type TriggerMenuInputProps = Omit<ComponentProps<typeof SDKTriggerMenuInput>, 'size'> &
  EditorLabelProps & {
    size?: StandardControlSize;
    variant?: keyof typeof textFieldSurfaces;
  };

function TriggerMenuInput({
  size = 'md',
  variant = 'filled',
  placeholder,
  className,
  id,
  label,
  labelVariant,
  waveDelay,
  ...props
}: TriggerMenuInputProps) {
  const editor = (controlId?: string, animated = false) => (
    <SDKTriggerMenuInput
      {...props}
      id={controlId}
      placeholder={placeholder ?? ' '}
      data-size={size}
      data-variant={variant}
      className={partClass(
        textareaVariants({ size, variant }),
        animated && 'not-focus:placeholder:text-transparent',
        className,
      )}
    />
  );
  return label ? (
    <EditorLabelLayout
      id={id}
      label={label}
      labelVariant={labelVariant}
      waveDelay={waveDelay}
      underline={variant === 'underline'}
    >
      {editor}
    </EditorLabelLayout>
  ) : (
    editor(id)
  );
}

function TriggerMenuContent({
  children,
  className,
  ref,
  sideOffset = 6,
  ...props
}: ComponentProps<typeof SDKTriggerMenuContent>) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="trigger-menu-item"]:not([data-disabled])',
    activeAttribute: 'data-highlighted',
  });
  const contentRef = useMemo(
    () => (ref ? mergeProps({ ref: containerRef }, { ref }).ref : containerRef),
    [containerRef, ref],
  );

  return (
    <SDKTriggerMenuContent
      {...props}
      ref={contentRef}
      sideOffset={sideOffset}
      className={partClass(
        'relative isolate z-50 min-w-[min(11rem,var(--available-width,100vw))] max-w-[min(22rem,var(--available-width,100vw))] [--trigger-menu-list-height:var(--available-height)] origin-(--transform-origin) rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-sm transition-[opacity,scale,filter] duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:blur-[3px] motion-safe:data-ending-style:scale-[0.98] motion-safe:data-ending-style:blur-[3px] motion-reduce:transition-none [&_[data-slot=trigger-menu-item]]:relative [&_[data-slot=trigger-menu-item]]:z-10',
        className,
      )}
    >
      {(state) => (
        <>
          <span aria-hidden="true" className={slidingHighlight} style={highlightStyle} />
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </SDKTriggerMenuContent>
  );
}

function TriggerMenuList({ className, ...props }: ComponentProps<typeof SDKTriggerMenuList>) {
  return (
    <SDKTriggerMenuList
      {...props}
      className={partClass(
        'scroll-fade grid max-h-[min(15rem,max(0px,calc(var(--trigger-menu-list-height,15rem)-0.625rem)))] min-w-0 gap-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent] aria-busy:opacity-60',
        '[&_:where([data-slot=trigger-menu-item])]:px-2 [&_:where([data-slot=trigger-menu-item])]:py-1.5 [&_:where([data-slot=trigger-menu-item])]:text-sm [&_:where([data-slot=trigger-menu-item])]:rounded-[max(0px,calc(var(--radius-lg,0.5rem)-var(--concentric-inset,0.25rem)))] [&_:where([data-slot=trigger-menu-item][data-disabled])]:opacity-50',
        className,
      )}
    />
  );
}

function TriggerMenuEmpty({ className, ...props }: ComponentProps<typeof SDKTriggerMenuEmpty>) {
  return (
    <SDKTriggerMenuEmpty
      {...props}
      className={partClass('px-3 py-2 text-center text-sm text-muted-foreground', className)}
    />
  );
}

function TriggerMenuGroup({ className, ...props }: ComponentProps<typeof SDKTriggerMenuGroup>) {
  return <SDKTriggerMenuGroup {...props} className={partClass('grid gap-1', className)} />;
}

function TriggerMenuGroupLabel({
  className,
  ...props
}: ComponentProps<typeof SDKTriggerMenuGroupLabel>) {
  return (
    <SDKTriggerMenuGroupLabel
      {...props}
      className={partClass('px-2 py-1 text-sm font-medium text-muted-foreground', className)}
    />
  );
}

function TriggerMenuHint({ className, ...props }: ComponentProps<typeof SDKTriggerMenuHint>) {
  return (
    <SDKTriggerMenuHint
      {...props}
      className={partClass('pointer-events-none text-muted-foreground', className)}
    />
  );
}

function TriggerMenuSeparator({
  className,
  render = <Separator />,
  ...props
}: ComponentProps<typeof SDKTriggerMenuSeparator>) {
  return (
    <SDKTriggerMenuSeparator {...props} render={render} className={partClass('my-1', className)} />
  );
}

function TriggerMenuStatus({ className, ...props }: ComponentProps<typeof SDKTriggerMenuStatus>) {
  return <SDKTriggerMenuStatus {...props} className={partClass('sr-only', className)} />;
}

type TriggerMenuItemProps<T = string> = ComponentProps<typeof SDKTriggerMenuItem<T>> & {
  icon?: ReactNode;
};

function TriggerMenuItem<T = string>({
  children,
  icon,
  className,
  ...props
}: TriggerMenuItemProps<T>) {
  return (
    <SDKTriggerMenuItem<T>
      {...props}
      className={partClass(
        `flex cursor-pointer touch-manipulation items-center gap-2 ${concentricRadius} px-2 py-1.5 ${controlTextSizes.md} [@media(pointer:coarse)]:min-h-11 data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:cursor-default data-disabled:opacity-50`,
        className,
      )}
    >
      {(state) => (
        <>
          {icon != null && (
            <TriggerMenuItemIcon className="size-4 shrink-0 [&>svg]:size-full">
              {icon}
            </TriggerMenuItemIcon>
          )}
          {typeof children === 'function' ? children(state) : (children ?? props.label)}
        </>
      )}
    </SDKTriggerMenuItem>
  );
}

export {
  createTriggerMenuController,
  type TextEditorAdapter,
  type TriggerDefinition,
  TriggerMenu,
  type TriggerMenuController,
  type TriggerMenuData,
  type TriggerMenuDataItem,
  TriggerMenuItems,
  type TriggerMenuProps,
  type TriggerMenuSelectDetails,
  textFieldAdapter,
} from '@ui-sdk/react/trigger-menu';
export {
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuHint,
  TriggerMenuInput,
  type TriggerMenuInputProps,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  type TriggerMenuItemProps,
  TriggerMenuList,
  TriggerMenuSeparator,
  TriggerMenuStatus,
};
