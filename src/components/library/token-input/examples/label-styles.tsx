'use client';

import { useId } from 'react';
import { Label } from '@/components/library/label';
import { TokenInput, TokenInputEditor } from '@/components/library/token-input';

const labels = ['standard', 'floating', 'wave'] as const;

function TokenInputLabelStylesDemo() {
  const fieldId = useId();
  return (
    <div className="grid w-full max-w-sm gap-5">
      {labels.map((labelVariant) => (
        <TokenInput key={labelVariant}>
          <div className="relative grid w-full min-w-0 gap-2">
            <Label
              htmlFor={`${fieldId}-1-${labelVariant}`}
              variant={labelVariant}
            >{`Message · ${labelVariant}`}</Label>
            <TokenInputEditor id={`${fieldId}-1-${labelVariant}`} />
          </div>
        </TokenInput>
      ))}
    </div>
  );
}

export { TokenInputLabelStylesDemo };
