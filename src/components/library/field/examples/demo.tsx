'use client';

import { Button } from '@/components/library/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/library/field';
import { Input } from '@/components/library/input';

function FieldDemo() {
  return (
    <form className="grid w-full max-w-sm gap-4" onSubmit={(event) => event.preventDefault()}>
      <Field name="email">
        <FieldLabel >Work email</FieldLabel>
        <Input type="email" autoComplete="email" placeholder="name@example.com" required />
        <FieldDescription>Use the address your teammate signs in with.</FieldDescription>
        <FieldError match="valueMissing">Enter a work email address.</FieldError>
        <FieldError match="typeMismatch">Enter a valid email address.</FieldError>
      </Field>
      <Button type="submit" className="justify-self-start">
        Invite teammate
      </Button>
    </form>
  );
}

export { FieldDemo };
