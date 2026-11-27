'use client';

import { cva } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import { Separator } from '@/components/library/separator';
import { CaretDownIcon, ColorUserIcon } from '@/components/library/soft-icons';
import {
  controlHeights,
  controlTextSizes,
  partClass,
  type StandardControlSize,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const triggerSizes = cva('max-w-full ps-3', {
  variants: {
    size: {
      xs: `${controlHeights.xs} ${controlTextSizes.xs} gap-2 [--account-avatar-size:1rem]`,
      sm: `${controlHeights.sm} ${controlTextSizes.sm} gap-2.5 [--account-avatar-size:1.25rem]`,
      md: `${controlHeights.md} ${controlTextSizes.md} gap-2.5 [--account-avatar-size:1.5rem]`,
      lg: `${controlHeights.lg} ${controlTextSizes.lg} gap-3 [--account-avatar-size:2rem]`,
    },
  },
  defaultVariants: { size: 'md' },
});

const expandingSurface =
  'min-w-0 h-auto contain-inline-size [interpolate-size:allow-keywords] motion-safe:data-[presentation=popover]:transition-[width,height,opacity] motion-safe:data-[presentation=popover]:duration-300 motion-safe:data-starting-style:w-(--anchor-width) motion-safe:data-starting-style:h-(--anchor-height) motion-safe:data-ending-style:w-(--anchor-width) motion-safe:data-ending-style:h-(--anchor-height) motion-safe:data-starting-style:scale-100 motion-safe:data-ending-style:scale-100 motion-reduce:transition-none';

const triggerHeight = { xs: 28, sm: 32, md: 40, lg: 48 } satisfies Record<
  StandardControlSize,
  number
>;
const fallbackAvatar = <ColorUserIcon className="size-full" />;
const chevron = <CaretDownIcon aria-hidden="true" className="ms-auto shrink-0" />;

type AccountMenuProps = Omit<ComponentProps<typeof DropdownMenu>, 'size'> & {
  name: string;
  email?: string;
  avatar?: ReactNode;
  size?: StandardControlSize;
  variant?: 'floating' | 'expanding';
  triggerProps?: Omit<ComponentProps<typeof DropdownMenuTrigger>, 'children' | 'size'>;
  contentProps?: Omit<ComponentProps<typeof DropdownMenuContent>, 'children'>;
};

function AccountMenu({
  name,
  email,
  avatar = fallbackAvatar,
  size = 'md',
  variant = 'floating',
  presentation = variant === 'floating' ? 'auto' : 'popover',
  triggerProps,
  contentProps,
  children,
  ...props
}: AccountMenuProps) {
  const expanding = variant === 'expanding';

  return (
    <DropdownMenu {...props} size={size} presentation={presentation}>
      <DropdownMenuTrigger
        {...triggerProps}
        data-size={size}
        data-variant={variant}
        className={partClass(
          triggerSizes({ size }),
          expanding && 'motion-safe:data-open:opacity-0',
          triggerProps?.className,
        )}
      >
        <span
          aria-hidden="true"
          data-slot="account-menu-avatar"
          className="grid size-[var(--account-avatar-size)] shrink-0 place-items-center overflow-hidden rounded-full bg-primary/10 text-primary"
        >
          {avatar}
        </span>
        <span className="min-w-0 truncate">{name}</span>
        {chevron}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        mobileTitle="Your account"
        sideOffset={expanding ? -triggerHeight[size] : undefined}
        {...contentProps}
        data-size={size}
        data-variant={variant}
        className={partClass('w-80', expanding && expandingSurface, contentProps?.className)}
      >
        <div
          className={cn(
            expanding &&
              'min-w-0 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:in-data-starting-style:opacity-0 motion-safe:in-data-ending-style:opacity-0',
          )}
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              <span className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-primary/10 text-primary"
                >
                  {avatar}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-popover-foreground">
                    {name}
                  </span>
                  {email && <span className="block truncate">{email}</span>}
                </span>
              </span>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          {children && <Separator className="my-1" />}
          {children}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { AccountMenu, type AccountMenuProps };
