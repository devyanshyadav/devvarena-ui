'use client';

import { TokenInput, TokenInputEditor } from '@/components/library/token-input';

const variants = ['filled', 'outline', 'ghost', 'underline'] as const;

export function TokenInputVariantsDemo() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      {variants.map((editor) => (
        <div key={editor} className="grid gap-2">
          <span className="text-sm font-medium capitalize">{editor}</span>
          <TokenInput
            defaultValue={['Review ', { type: 'file', value: 'brief.md', label: 'brief.md' }]}
          >
            <TokenInputEditor variant={editor} aria-label={`${editor} draft`} />
          </TokenInput>
        </div>
      ))}
    </div>
  );
}
