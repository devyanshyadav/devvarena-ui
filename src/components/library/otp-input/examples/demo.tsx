'use client';

import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from '@/components/library/otp-input';

function OTPInputDemo() {
  return (
    <Field className="grid justify-items-start gap-2">
      <FieldLabel className="text-sm font-medium">Verification code</FieldLabel>
      <OTPInput maxLength={6} pattern="digits">
        <OTPInputGroup>
          {[0, 1, 2].map((index) => (
            <OTPInputSlot index={index} key={index} />
          ))}
        </OTPInputGroup>
        <OTPInputSeparator />
        <OTPInputGroup>
          {[3, 4, 5].map((index) => (
            <OTPInputSlot index={index} key={index} />
          ))}
        </OTPInputGroup>
      </OTPInput>
      <FieldDescription className="text-xs text-muted-foreground">
        Enter or paste the six-digit code.
      </FieldDescription>
    </Field>
  );
}

export { OTPInputDemo };
