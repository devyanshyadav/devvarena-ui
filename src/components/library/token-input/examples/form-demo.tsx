'use client';

import { Field, FieldLabel } from '@ui-sdk/react/field';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import { FileDocumentIcon } from '@/components/library/soft-icons';
import {
  createTokenInputController,
  TokenInput,
  TokenInputEditor,
  type TokenInputValue,
} from '@/components/library/token-input';

const draft: TokenInputValue = [
  'Review ',
  { type: 'file', value: 'brief.md', label: 'brief.md', icon: <FileDocumentIcon /> },
  ' before publishing.',
];

export function TokenInputFormDemo() {
  const [controller] = useState(createTokenInputController);
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <form
      className="grid w-full max-w-md gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const entry = new FormData(event.currentTarget).get('draft');
        if (typeof entry === 'string') setSaved(entry);
      }}
      onReset={() => setSaved(null)}
    >
      <Field className="grid gap-2">
        <FieldLabel className="text-sm font-medium">Review draft</FieldLabel>
        <TokenInput
          controller={controller}
          defaultValue={draft}
          name="draft"
          required
          submitShortcut="mod+enter"
        >
          <TokenInputEditor placeholder="Write a draft…" />
        </TokenInput>
      </Field>
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Save draft</Button>
        <Button type="reset" variant="outline">
          Reset draft
        </Button>
      </div>
      {saved !== null && (
        <output className="wrap-anywhere text-sm text-muted-foreground">{saved}</output>
      )}
    </form>
  );
}
