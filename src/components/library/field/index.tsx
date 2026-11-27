'use client';

import {
  Field as SDKField,
  FieldControl as SDKFieldControl,
  FieldDescription as SDKFieldDescription,
  FieldError as SDKFieldError,
  FieldGroup as SDKFieldGroup,
  FieldLabel as SDKFieldLabel,
  FieldLegend as SDKFieldLegend,
  FieldSet as SDKFieldSet,
} from '@ui-sdk/react/field';
import type { ComponentProps } from 'react';
import { focusRing } from '@/lib/surface-inset';
import { textFieldSurfaces } from '@/lib/text-field-styles';
import { partClass } from '@/lib/utils';

function FieldControl({ className, ...props }: ComponentProps<typeof SDKFieldControl>) {
  return (
    <SDKFieldControl
      {...props}
      className={partClass(
        'min-w-0 rounded-lg border px-3 py-2 text-sm',
        textFieldSurfaces.filled,
        focusRing,
        className,
      )}
    />
  );
}
function Field({ className, ...props }: ComponentProps<typeof SDKField>) {
  return <SDKField {...props} className={partClass('group/field grid min-w-0 gap-2', className)} />;
}

function FieldLabel({ className, ...props }: ComponentProps<typeof SDKFieldLabel>) {
  return (
    <SDKFieldLabel
      {...props}
      className={partClass(
        'text-sm font-medium text-foreground group-data-invalid/field:text-destructive data-disabled:opacity-50',
        className,
      )}
    />
  );
}

function FieldDescription({ className, ...props }: ComponentProps<typeof SDKFieldDescription>) {
  return (
    <SDKFieldDescription
      {...props}
      className={partClass('text-sm text-muted-foreground', className)}
    />
  );
}

function FieldError({ className, ...props }: ComponentProps<typeof SDKFieldError>) {
  return <SDKFieldError {...props} className={partClass('text-sm text-destructive', className)} />;
}

function FieldSet({ className, ...props }: ComponentProps<typeof SDKFieldSet>) {
  return (
    <SDKFieldSet {...props} className={partClass('grid min-w-0 gap-4 border-0 p-0', className)} />
  );
}

function FieldLegend({ className, ...props }: ComponentProps<typeof SDKFieldLegend>) {
  return (
    <SDKFieldLegend
      {...props}
      className={partClass('mb-3 text-sm font-semibold text-foreground', className)}
    />
  );
}

function FieldGroup({ className, ...props }: ComponentProps<typeof SDKFieldGroup>) {
  return <SDKFieldGroup {...props} className={partClass('grid min-w-0 gap-4', className)} />;
}

export { useFieldControl } from '@ui-sdk/react/field';
export {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
};
