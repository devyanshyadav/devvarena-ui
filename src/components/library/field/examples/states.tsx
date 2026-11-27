'use client';

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/library/field';
import { Input } from '@/components/library/input';

function FieldStatesDemo() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Field name="workspace" invalid>
        <FieldLabel>Workspace address</FieldLabel>
        <Input defaultValue="design" />
        <FieldError match={true}>This workspace address is taken.</FieldError>
      </Field>
      <FieldSet disabled>
        <FieldLegend>Billing contact</FieldLegend>
        <FieldGroup>
          <Field name="company">
            <FieldLabel>Company</FieldLabel>
            <Input defaultValue="Northstar Studio" />
            <FieldDescription>
              Billing contact changes are managed by your administrator.
            </FieldDescription>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  );
}

export { FieldStatesDemo };
