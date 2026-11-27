'use client';

import { TokenInput, TokenInputEditor } from '@/components/library/token-input';

const exampleTokens = ['Review ', { type: 'file', value: 'brief.md', label: 'brief.md' }];

function TokenInputStatesDemo() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <TokenInput defaultValue={exampleTokens}>
        <TokenInputEditor aria-label="Editable draft" placeholder="Editable" />
      </TokenInput>
      <TokenInput defaultValue={exampleTokens} readOnly>
        <TokenInputEditor aria-label="Read-only draft" />
      </TokenInput>
      <TokenInput defaultValue={exampleTokens} disabled>
        <TokenInputEditor aria-label="Disabled draft" />
      </TokenInput>
      <TokenInput defaultValue={exampleTokens}>
        <TokenInputEditor aria-label="Invalid draft" aria-invalid="true" />
      </TokenInput>
    </div>
  );
}

export { TokenInputStatesDemo };
