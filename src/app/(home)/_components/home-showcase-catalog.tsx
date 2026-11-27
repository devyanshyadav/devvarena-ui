'use client';

import { lazy } from 'react';
import { BookmarkIcon, CalendarIcon, SparkleIcon } from '@/components/library/soft-icons';

function SoftIconPreview() {
  return (
    <div
      role="img"
      aria-label="Bookmark, calendar, and sparkle icons"
      className="flex items-center gap-5"
    >
      <BookmarkIcon aria-hidden="true" className="size-8" />
      <CalendarIcon aria-hidden="true" className="size-8" />
      <SparkleIcon aria-hidden="true" className="size-8" />
    </div>
  );
}

const examples = [
  [
    'alert',
    'Alert',
    () =>
      import('@/components/library/alert/examples/dismiss-demo').then((module) => ({
        default: module.AlertDismissDemo,
      })),
  ],
  [
    'autocomplete',
    'Autocomplete',
    () =>
      import('@/components/library/autocomplete/examples/inline').then((module) => ({
        default: module.AutocompleteInlineDemo,
      })),
  ],
  [
    'collapsible',
    'Collapsible',
    () =>
      import('@/components/library/collapsible/examples/demo').then((module) => ({
        default: module.CollapsibleDemo,
      })),
  ],
  [
    'combobox',
    'Combobox',
    () =>
      import('@/components/library/combobox/examples/creatable-tags').then((module) => ({
        default: module.ComboboxCreatableTagsDemo,
      })),
  ],
  [
    'command',
    'Command',
    () =>
      import('@/components/library/command/examples/nested-pages').then((module) => ({
        default: module.CommandNestedPagesDemo,
      })),
  ],
  [
    'date-picker',
    'Date picker',
    () =>
      import('@/components/library/date-picker/examples/demo').then((module) => ({
        default: module.DatePickerDemo,
      })),
  ],
  [
    'dropdown-menu',
    'Dropdown menu',
    () =>
      import('@/components/library/dropdown-menu/examples/demo').then((module) => ({
        default: module.DropdownMenuDemo,
      })),
  ],
  [
    'energy-slider',
    'Energy slider',
    () =>
      import('@/components/library/energy-slider/examples/demo').then((module) => ({
        default: module.EnergySliderDemo,
      })),
  ],
  [
    'field',
    'Field',
    () =>
      import('@/components/library/field/examples/demo').then((module) => ({
        default: module.FieldDemo,
      })),
  ],
  [
    'input',
    'Input',
    () =>
      import('@/components/library/input/examples/demo').then((module) => ({
        default: module.InputDemo,
      })),
  ],
  [
    'input-group',
    'Input group',
    () =>
      import('@/components/library/input-group/examples/currency-amount').then((module) => ({
        default: module.InputGroupCurrencyDemo,
      })),
  ],
  [
    'list',
    'List',
    () =>
      import('@/components/library/list/examples/demo').then((module) => ({
        default: module.ListDemo,
      })),
  ],
  [
    'otp-input',
    'OTP input',
    () =>
      import('@/components/library/otp-input/examples/demo').then((module) => ({
        default: module.OTPInputDemo,
      })),
  ],
  [
    'pagination',
    'Pagination',
    () =>
      import('@/components/library/pagination/examples/demo').then((module) => ({
        default: module.PaginationDemo,
      })),
  ],
  [
    'popover',
    'Popover',
    () =>
      import('@/components/library/popover/examples/demo').then((module) => ({
        default: module.PopoverDemo,
      })),
  ],
  [
    'radio',
    'Radio',
    () =>
      import('@/components/library/radio/examples/demo').then((module) => ({
        default: module.RadioDemo,
      })),
  ],
  [
    'select',
    'Select',
    () =>
      import('@/components/library/select/examples/selection-demo').then((module) => ({
        default: module.SelectSearchDemo,
      })),
  ],
  [
    'separator',
    'Separator',
    () =>
      import('@/components/library/separator/examples/demo').then((module) => ({
        default: module.SeparatorDemo,
      })),
  ],
  [
    'textarea',
    'Textarea',
    () =>
      import('@/components/library/textarea/examples/form').then((module) => ({
        default: module.TextareaFormDemo,
      })),
  ],
  [
    'time-input',
    'Time input',
    () =>
      import('@/components/library/time-input/examples/demo').then((module) => ({
        default: module.TimeInputDemo,
      })),
  ],
  [
    'toast',
    'Toast',
    () =>
      import('@/components/library/toast/examples/demo').then((module) => ({
        default: module.ToastDemo,
      })),
  ],
  [
    'token-input',
    'Token input',
    () =>
      import('@/components/library/token-input/examples/demo').then((module) => ({
        default: module.TokenInputDemo,
      })),
  ],
  [
    'tooltip',
    'Tooltip',
    () =>
      import('@/components/library/tooltip/examples/demo').then((module) => ({
        default: module.TooltipDemo,
      })),
  ],
  [
    'tree',
    'Tree',
    () =>
      import('@/components/library/tree/examples/demo').then((module) => ({
        default: module.TreeDemo,
      })),
  ],
  ['soft-icons', 'Soft icons', async () => ({ default: SoftIconPreview })],
] as const;

const catalogTiles = examples.map(([slug, label, load]) => {
  const Preview = lazy(load);
  return {
    slug,
    label,
    content: (
      <div className="flex w-full min-w-0 justify-center">
        <Preview />
      </div>
    ),
  };
});

export { catalogTiles };
