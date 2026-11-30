'use client';

import {
  ColorPicker as SDKColorPicker,
  ColorPickerArea as SDKColorPickerArea,
  ColorPickerAreaCanvas as SDKColorPickerAreaCanvas,
  ColorPickerAreaThumb as SDKColorPickerAreaThumb,
  ColorPickerChannelInput as SDKColorPickerChannelInput,
  ColorPickerEyeDropper as SDKColorPickerEyeDropper,
  ColorPickerInput as SDKColorPickerInput,
  ColorPickerSlider as SDKColorPickerSlider,
  ColorPickerSliderThumb as SDKColorPickerSliderThumb,
  ColorPickerSwatch as SDKColorPickerSwatch,
  ColorPickerSwatches as SDKColorPickerSwatches,
  ColorPickerSwatchItem as SDKColorPickerSwatchItem,
} from '@ui-sdk/react/color-picker';
import { cva } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext } from 'react';
import { type ButtonProps, buttonVariants } from '@/components/library/button';
import { inputVariants } from '@/components/library/input';
import {
  compactControlHeights,
  controlHeights,
  focusRing,
  iconSizes,
  partClass,
  type StandardControlSize,
  type textFieldSurfaces,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const SizeContext = createContext<StandardControlSize>('md');

const pickerStyles = cva('grid w-full min-w-0 text-foreground', {
  variants: {
    size: {
      xs: 'max-w-56 gap-2',
      sm: 'max-w-64 gap-2.5',
      md: 'max-w-72 gap-3',
      lg: 'max-w-80 gap-4',
    },
  },
  defaultVariants: { size: 'md' },
});

const areaStyles =
  'relative aspect-[3/2] w-full touch-none overflow-hidden rounded-lg border border-border bg-clip-padding shadow-sm [background-image:var(--color-area-background)]';

const areaThumbStyles = cva(
  '-translate-x-1/2 -translate-y-1/2 aspect-square rounded-lg border-2 border-white shadow-sm [background:var(--color-picker-color)] rtl:translate-x-1/2',
  {
    variants: {
      size: {
        xs: `${compactControlHeights.xs}`,
        sm: `${compactControlHeights.sm}`,
        md: `${compactControlHeights.md} `,
        lg: `${compactControlHeights.lg} `,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const sliderStyles = cva(
  'relative w-full touch-none rounded-lg border border-border bg-clip-padding [background-color:var(--background)] [background-image:var(--color-slider-background),conic-gradient(var(--border)_25%,transparent_0_50%,var(--border)_0_75%,transparent_0)] [background-size:auto,0.5rem_0.5rem] data-[orientation=vertical]:aspect-[1/10] data-[orientation=vertical]:h-auto',
  {
    variants: {
      size: {
        xs: `${compactControlHeights.xs} data-[orientation=vertical]:w-1`,
        sm: `${compactControlHeights.sm} data-[orientation=vertical]:w-1.5`,
        md: `${compactControlHeights.md} data-[orientation=vertical]:w-2`,
        lg: `${compactControlHeights.lg} data-[orientation=vertical]:w-3`,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

const swatchStyles = cva(
  'shrink-0 aspect-square rounded-lg border border-border shadow-sm [background-color:var(--background)] [background-image:linear-gradient(var(--color-picker-color),var(--color-picker-color)),conic-gradient(var(--border)_25%,transparent_0_50%,var(--border)_0_75%,transparent_0)] [background-size:auto,0.5rem_0.5rem]',
  {
    variants: {
      size: {
        xs: `${controlHeights.xs}`,
        sm: `${controlHeights.sm}`,
        md: `${controlHeights.md} `,
        lg: `${controlHeights.lg} `,
      },
    },
    defaultVariants: { size: 'md' },
  },
);

type ColorPickerProps = ComponentProps<typeof SDKColorPicker> & { size?: StandardControlSize };

function ColorPicker({ size = 'md', className, ...props }: ColorPickerProps) {
  return (
    <SizeContext value={size}>
      <SDKColorPicker
        {...props}
        data-size={size}
        className={partClass(pickerStyles({ size }), className)}
      />
    </SizeContext>
  );
}
function ColorPickerArea({
  className,
  size,
  ...props
}: ComponentProps<typeof SDKColorPickerArea> & { size?: StandardControlSize }) {
  const rootSize = useContext(SizeContext);
  return (
    <SDKColorPickerArea
      data-size={size ?? rootSize}
      className={partClass(areaStyles, className)}
      {...props}
    />
  );
}
function ColorPickerAreaCanvas({
  className,
  ...props
}: ComponentProps<typeof SDKColorPickerAreaCanvas>) {
  return (
    <SDKColorPickerAreaCanvas
      className={cn('block size-full rounded-[inherit]', className)}
      {...props}
    />
  );
}
function ColorPickerAreaThumb({
  size: sizeProp,
  className,
  ...props
}: ComponentProps<typeof SDKColorPickerAreaThumb> & { size?: StandardControlSize }) {
  const rootSize = useContext(SizeContext);
  const size = sizeProp ?? rootSize;
  return (
    <SDKColorPickerAreaThumb
      className={partClass(areaThumbStyles({ size }), className)}
      {...props}
    />
  );
}
function ColorPickerSlider({
  size: sizeProp,
  className,
  ...props
}: ComponentProps<typeof SDKColorPickerSlider> & { size?: StandardControlSize }) {
  const rootSize = useContext(SizeContext);
  const size = sizeProp ?? rootSize;
  return (
    <SDKColorPickerSlider className={partClass(sliderStyles({ size }), className)} {...props} />
  );
}
function ColorPickerSliderThumb({
  className,
  ...props
}: ComponentProps<typeof SDKColorPickerSliderThumb>) {
  return (
    <SDKColorPickerSliderThumb
      className={cn(
        cn(
          'absolute -inset-y-3  aspect-square rounded-lg border-2 ring ring-border border-white shadow-sm [background:var(--color-picker-color)] data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:[translate:calc(var(--color-slider-thumb-position)*-1)_-50%] data-[orientation=vertical]:left-1/2 data-[orientation=vertical]:[translate:-50%_var(--color-slider-thumb-position)] rtl:data-[orientation=horizontal]:[translate:var(--color-slider-thumb-position)_-50%]',
        ),
        className,
      )}
      {...props}
    />
  );
}
type ColorPickerInputProps = Omit<ComponentProps<typeof SDKColorPickerInput>, 'size'> & {
  size?: StandardControlSize;
  htmlSize?: number;
  variant?: keyof typeof textFieldSurfaces;
};

function ColorPickerInput({
  size: sizeProp,
  variant = 'outline',
  htmlSize,
  className,
  ...props
}: ColorPickerInputProps) {
  const rootSize = useContext(SizeContext);
  const size = sizeProp ?? rootSize;
  return (
    <SDKColorPickerInput
      {...props}
      size={htmlSize}
      data-size={size}
      data-variant={variant}
      className={partClass(inputVariants({ variant, size }), 'font-mono', className)}
    />
  );
}

type ColorPickerChannelInputProps = Omit<
  ComponentProps<typeof SDKColorPickerChannelInput>,
  'size'
> & {
  size?: StandardControlSize;
  htmlSize?: number;
  variant?: keyof typeof textFieldSurfaces;
};

function ColorPickerChannelInput({
  size: sizeProp,
  variant = 'outline',
  htmlSize,
  className,
  ...props
}: ColorPickerChannelInputProps) {
  const rootSize = useContext(SizeContext);
  const size = sizeProp ?? rootSize;
  return (
    <SDKColorPickerChannelInput
      {...props}
      size={htmlSize}
      data-size={size}
      data-variant={variant}
      className={partClass(
        inputVariants({ variant, size }),
        'text-center font-mono tabular-nums',
        className,
      )}
    />
  );
}

type ColorPickerEyeDropperProps = ComponentProps<typeof SDKColorPickerEyeDropper> & {
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
};

function ColorPickerEyeDropper({
  size: sizeProp,
  variant = 'outline',
  className,
  ...props
}: ColorPickerEyeDropperProps) {
  const rootSize = useContext(SizeContext);
  const size = sizeProp ?? iconSizes[rootSize];
  return (
    <SDKColorPickerEyeDropper
      {...props}
      data-size={size}
      data-variant={variant}
      className={partClass(buttonVariants({ variant, size }), 'data-unsupported:hidden', className)}
    />
  );
}
function ColorPickerSwatch({
  size: sizeProp,
  className,
  ...props
}: ComponentProps<typeof SDKColorPickerSwatch> & { size?: StandardControlSize }) {
  const rootSize = useContext(SizeContext);
  const size = sizeProp ?? rootSize;
  return (
    <SDKColorPickerSwatch className={partClass(swatchStyles({ size }), className)} {...props} />
  );
}
function ColorPickerSwatches({
  className,
  ...props
}: ComponentProps<typeof SDKColorPickerSwatches>) {
  return <SDKColorPickerSwatches className={cn('flex flex-wrap gap-1', className)} {...props} />;
}
function ColorPickerSwatchItem({
  size: sizeProp,
  className,
  ...props
}: ComponentProps<typeof SDKColorPickerSwatchItem> & { size?: StandardControlSize }) {
  const rootSize = useContext(SizeContext);
  const size = sizeProp ?? rootSize;
  return (
    <SDKColorPickerSwatchItem
      className={partClass(
        'aspect-square rounded-lg border border-border data-[selected]:ring-2 data-[selected]:ring-foreground shadow-sm [background-color:var(--background)] [background-image:linear-gradient(var(--color-picker-color),var(--color-picker-color)),conic-gradient(var(--border)_25%,transparent_0_50%,var(--border)_0_75%,transparent_0)] [background-size:auto,0.5rem_0.5rem]',
        controlHeights[size],
        focusRing,
        className,
      )}
      {...props}
    />
  );
}

export {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  type ColorPickerChannelInputProps,
  ColorPickerEyeDropper,
  type ColorPickerEyeDropperProps,
  ColorPickerInput,
  type ColorPickerInputProps,
  type ColorPickerProps,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
};
