'use client';

import { TokenInput, TokenInputEditor } from '@/components/library/token-input';

const draft = [
  'Mention ',
  { type: 'person', value: 'alex', label: 'Alex Morgan' },
  ' in this update.',
];
const deletionModes = [
  { mode: 'whole', label: 'Remove at once' },
  { mode: 'select', label: 'Select, then remove' },
  { mode: 'revert', label: 'Turn back into text' },
] as const;

function TokenInputDeletionDemo() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-3">
      {deletionModes.map(({ mode, label }) => (
        <div key={mode} className="grid min-w-0 content-start gap-2">
          <span className="text-sm font-medium">{label}</span>
          <TokenInput defaultValue={draft} tokenDeletion={mode}>
            <TokenInputEditor aria-label={label} />
          </TokenInput>
        </div>
      ))}
    </div>
  );
}

export { TokenInputDeletionDemo };
