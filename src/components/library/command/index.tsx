'use client';

import {
  Command as SDKCommand,
  CommandEmpty as SDKCommandEmpty,
  CommandGroup as SDKCommandGroup,
  CommandGroupLabel as SDKCommandGroupLabel,
  CommandInput as SDKCommandInput,
  CommandItem as SDKCommandItem,
  CommandItemIcon as SDKCommandItemIcon,
  CommandItemText as SDKCommandItemText,
  CommandList as SDKCommandList,
  type CommandProps as SDKCommandProps,
  CommandSeparator as SDKCommandSeparator,
  CommandShortcut as SDKCommandShortcut,
  CommandStatus as SDKCommandStatus,
} from '@ui-sdk/react/command';
import { cva } from 'class-variance-authority';
import { type ComponentProps, createContext, type ReactNode, useContext, useId } from 'react';
import { inputVariants } from '@/components/library/input';
import { Label } from '@/components/library/label';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  clampWaveDelay,
  compactControlMinHeights,
  concentricRadius,
  controlMinHeights,
  controlTextSizes,
  getTextFieldIconPadding,
  partClass,
  type StandardControlSize,
  slidingHighlight as slidingHighlightClass,
  textFieldLabelMotion,
  textFieldLabelSegmenter,
  textFieldLayout,
  type textFieldSurfaces,
  textFieldWaveMotion,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const CommandSizeContext = createContext<StandardControlSize>('md');

const commandItemStyles = cva(
  `relative flex min-w-0 cursor-pointer touch-manipulation select-none items-center ${concentricRadius} text-start outline-none [@media(pointer:coarse)]:min-h-11 data-highlighted:text-accent-foreground group-not-data-sliding-highlight/command-list:data-highlighted:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50 data-pending:cursor-progress data-pending:opacity-60`,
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

const commandGroupLabelStyles = cva('font-medium text-muted-foreground', {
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

const HIGHLIGHT_SELECTOR = '[data-slot="command-item"]:not([data-disabled])';

type CommandProps = SDKCommandProps & { size?: StandardControlSize };

function Command({ size = 'md', className, ...props }: CommandProps) {
  return (
    <CommandSizeContext value={size}>
      <SDKCommand
        {...props}
        data-size={size}
        className={partClass('flex min-h-0 min-w-0 flex-col gap-2', className)}
      />
    </CommandSizeContext>
  );
}

type CommandInputVariant = keyof typeof textFieldSurfaces;
type CommandInputLabelVariant = 'standard' | 'floating' | 'wave';

type CommandInputProps = Omit<ComponentProps<typeof SDKCommandInput>, 'size'> & {
  size?: StandardControlSize;
  variant?: CommandInputVariant;
  htmlSize?: number;
  label?: string;
  labelVariant?: CommandInputLabelVariant;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  waveDelay?: number;
  containerProps?: Omit<ComponentProps<'div'>, 'children'>;
};

function CommandInput({
  size,
  variant = 'filled',
  htmlSize,
  label,
  labelVariant = 'standard',
  icon,
  iconPosition = 'start',
  waveDelay = 24,
  containerProps,
  id,
  placeholder,
  className,
  ...props
}: CommandInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const contextSize = useContext(CommandSizeContext);
  const inputSize = size ?? contextSize;
  const animated = Boolean(label) && labelVariant !== 'standard';
  const underline = variant === 'underline';
  const graphemes =
    animated && labelVariant === 'wave' && label
      ? Array.from(textFieldLabelSegmenter.segment(label), (part) => ({
          text: part.segment,
          offset: part.index,
        }))
      : [];
  const delay = clampWaveDelay(waveDelay, graphemes.length);
  const paddingForIcon = icon ? getTextFieldIconPadding(iconPosition, underline) : undefined;

  const inputElement = (
    <SDKCommandInput
      {...props}
      id={id ?? (label ? inputId : undefined)}
      size={htmlSize}
      placeholder={animated ? ' ' : placeholder}
      data-size={inputSize}
      data-variant={variant}
      className={partClass(inputVariants({ size: inputSize, variant }), paddingForIcon, className)}
    />
  );

  if (!label && !icon && !containerProps) {
    return inputElement;
  }

  return (
    <div
      {...containerProps}
      data-slot="command-input-container"
      data-disabled={props.disabled ? '' : undefined}
      className={cn('w-full min-w-0', containerProps?.className)}
    >
      {label && !animated && (
        <Label
          htmlFor={inputId}
          data-field-label="command-input-label"
          className={cn(
            'mb-2 block font-medium leading-5 text-foreground',
            controlTextSizes[inputSize],
            props.disabled && 'opacity-50',
          )}
        >
          {label}
        </Label>
      )}
      <div
        data-slot="command-input-control"
        data-variant={variant}
        data-size={inputSize}
        className="group/field relative"
      >
        {inputElement}
        {animated && label && (
          <Label
            htmlFor={inputId}
            data-field-label="command-input-label"
            className={cn(
              'pointer-events-none absolute top-1/2 -translate-y-1/2 leading-5 text-muted-foreground motion-reduce:transition-none',
              labelVariant === 'floating' &&
                'transition-[top,color] duration-200 ease-out group-has-[input:focus]/field:top-0 group-has-[input:focus]/field:text-primary group-has-[input:not(:placeholder-shown)]/field:top-0',
              'max-w-[calc(100%-1.5rem)]',
              controlTextSizes[inputSize],
              icon && iconPosition === 'start'
                ? underline
                  ? textFieldLayout.floatingUnderlineIcon
                  : textFieldLayout.floatingWithIcon
                : underline
                  ? '-start-1'
                  : textFieldLayout.floatingStart,
              icon && 'max-w-[calc(100%-3.25rem)]',
              props.disabled && 'opacity-50',
            )}
          >
            <span className="sr-only">{label}</span>
            <span
              aria-hidden="true"
              className="-my-6 block overflow-hidden text-ellipsis whitespace-pre px-1 py-6"
            >
              {labelVariant === 'wave' ? (
                graphemes.map(({ text, offset }, index) => (
                  <span
                    key={`${label}-${offset}`}
                    className={textFieldWaveMotion}
                    style={{ transitionDelay: `${index * delay}ms` }}
                  >
                    {text === ' ' ? '\u00A0' : text}
                  </span>
                ))
              ) : (
                <span className={textFieldLabelMotion}>{label}</span>
              )}
            </span>
          </Label>
        )}
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-1/2 inline-flex -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors duration-200 group-has-[input:focus]/field:text-primary motion-reduce:transition-none [&>svg]:size-full',
              textFieldLayout.icon,
              iconPosition === 'start'
                ? underline
                  ? 'start-0'
                  : textFieldLayout.iconStart
                : underline
                  ? 'end-0'
                  : textFieldLayout.iconEnd,
              props.disabled && 'opacity-50',
            )}
          >
            {icon}
          </span>
        )}
      </div>
    </div>
  );
}

type CommandListProps = ComponentProps<typeof SDKCommandList> & {
  slidingHighlight?: boolean;
};

function CommandList({ slidingHighlight = true, className, children, ...props }: CommandListProps) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: HIGHLIGHT_SELECTOR,
    activeAttribute: 'data-highlighted',
    disabled: !slidingHighlight,
  });

  return (
    <div
      data-sliding-highlight={slidingHighlight ? '' : undefined}
      className="group/command-list scroll-fade max-h-72 min-h-0 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]"
    >
      <div ref={containerRef} className="relative isolate">
        {slidingHighlight && (
          <span aria-hidden="true" style={highlightStyle} className={slidingHighlightClass} />
        )}
        <SDKCommandList
          {...props}
          className={partClass('relative grid min-w-0 gap-0.5 p-1', className)}
        >
          {children}
        </SDKCommandList>
      </div>
    </div>
  );
}

function CommandSeparator({ className, ...props }: ComponentProps<typeof SDKCommandSeparator>) {
  return (
    <SDKCommandSeparator
      {...props}
      render={<Separator />}
      className={partClass('my-1', className)}
    />
  );
}

function CommandItem({ className, ...props }: ComponentProps<typeof SDKCommandItem>) {
  const size = useContext(CommandSizeContext);
  return (
    <SDKCommandItem
      {...props}
      data-size={size}
      className={partClass(commandItemStyles({ size }), className)}
    />
  );
}

function CommandItemText({ className, ...props }: ComponentProps<typeof SDKCommandItemText>) {
  return (
    <SDKCommandItemText
      {...props}
      className={partClass(
        'min-w-0 flex-1 truncate [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-foreground',
        className,
      )}
    />
  );
}

function CommandItemIcon({ className, ...props }: ComponentProps<typeof SDKCommandItemIcon>) {
  return (
    <SDKCommandItemIcon
      {...props}
      className={partClass(
        'inline-flex size-4 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-full',
        className,
      )}
    />
  );
}

function CommandGroup({ className, ...props }: ComponentProps<typeof SDKCommandGroup>) {
  return <SDKCommandGroup {...props} className={partClass('grid gap-0.5', className)} />;
}

function CommandGroupLabel({ className, ...props }: ComponentProps<typeof SDKCommandGroupLabel>) {
  const size = useContext(CommandSizeContext);
  return (
    <SDKCommandGroupLabel
      {...props}
      className={partClass(commandGroupLabelStyles({ size }), className)}
    />
  );
}

function CommandEmpty({ className, ...props }: ComponentProps<typeof SDKCommandEmpty>) {
  return (
    <SDKCommandEmpty
      {...props}
      className={partClass(
        'px-3 py-6 text-center text-sm text-muted-foreground empty:hidden',
        className,
      )}
    />
  );
}

function CommandStatus({ className, ...props }: ComponentProps<typeof SDKCommandStatus>) {
  return (
    <SDKCommandStatus
      {...props}
      className={partClass('px-3 py-2 text-xs text-muted-foreground empty:hidden', className)}
    />
  );
}

function CommandShortcut({ className, ...props }: ComponentProps<typeof SDKCommandShortcut>) {
  return (
    <SDKCommandShortcut
      {...props}
      className={partClass(
        cn(
          compactControlMinHeights.sm,
          'ms-auto inline-flex min-w-6 items-center justify-center rounded-lg border border-border/60 bg-muted/60 px-1.5 font-sans text-xs text-muted-foreground',
        ),
        className,
      )}
    />
  );
}

export {
  CommandItems,
  CommandPage,
  createCommandController,
} from '@ui-sdk/react/command';
export {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  type CommandInputLabelVariant,
  type CommandInputProps,
  type CommandInputVariant,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  type CommandListProps,
  type CommandProps,
  CommandSeparator,
  CommandShortcut,
  CommandStatus,
};
