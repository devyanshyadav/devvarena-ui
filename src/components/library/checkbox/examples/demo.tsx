'use client';

import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { Checkbox, CheckboxIndicator } from '@/components/library/checkbox';

function CheckboxDemo() {
  return (
    <Field className="grid max-w-sm grid-cols-[auto_1fr] items-start gap-3">
      <Checkbox defaultChecked>
        <CheckboxIndicator />
      </Checkbox>
      <div className="grid gap-1">
        <FieldLabel className="cursor-pointer text-sm font-medium">Product updates</FieldLabel>
        <FieldDescription className="text-sm text-muted-foreground">
          Receive a monthly email about new features.
        </FieldDescription>
      </div>
    </Field>
  );
}

export { CheckboxDemo };
