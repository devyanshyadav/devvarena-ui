'use client';

import { TokenInput, TokenInputEditor } from '@/components/library/token-input';

const labels = ['standard', 'floating', 'wave'] as const;

function TokenInputLabelStylesDemo() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      {labels.map((labelVariant) => (
        <TokenInput key={labelVariant}>
          <TokenInputEditor label={`Message · ${labelVariant}`} labelVariant={labelVariant} />
        </TokenInput>
      ))}
    </div>
  );
}

export { TokenInputLabelStylesDemo };
