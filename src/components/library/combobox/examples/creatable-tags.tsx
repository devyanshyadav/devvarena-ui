'use client';

import { useState } from 'react';
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxChipsOverflow,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxSelectAll,
  ComboboxSeparator,
  ComboboxValue,
} from '@/components/library/combobox';
import { CheckIcon, LoaderIcon, MinusIcon, PlusIcon } from '@/components/library/soft-icons';

const initialTags = [
  'Accessibility',
  'Bug',
  'Design System',
  'Documentation',
  'Performance',
  'Security',
];

function saveTag(name: string) {
  return new Promise<void>((resolve, reject) =>
    window.setTimeout(
      () =>
        name.length > 20 ? reject(new Error('Tags must be 20 characters or fewer.')) : resolve(),
      650,
    ),
  );
}

function ComboboxCreatableTagsDemo() {
  const [tags, setTags] = useState(initialTags);
  const [selected, setSelected] = useState<string[]>(['Design System', 'Accessibility']);

  return (
    <div className="grid w-full max-w-sm gap-2">
      <Combobox multiple value={selected} onValueChange={setSelected}>
        <ComboboxLabel>Issue labels</ComboboxLabel>
        <ComboboxChips>
          <ComboboxValue>
            {(state) =>
              (state.value as string[]).map((tag) => (
                <ComboboxChip key={tag} value={tag}>
                  {tag}
                  <ComboboxChipRemove aria-label={`Remove ${tag}`} />
                </ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxChipsOverflow />
        </ComboboxChips>
        <ComboboxInput placeholder="Search or type a new label…" />
        <ComboboxContent mobileTitle="Issue labels">
          <ComboboxEmpty>Type at least 2 characters to create a label.</ComboboxEmpty>
          <ComboboxList>
            <ComboboxSelectAll>
              {(state) => (
                <>
                  <span className="flex-1">Select all</span>
                  {state.checked && (
                    <CheckIcon aria-hidden="true" className="size-4 text-primary" />
                  )}
                  {state.indeterminate && (
                    <MinusIcon aria-hidden="true" className="size-4 text-primary" />
                  )}
                </>
              )}
            </ComboboxSelectAll>
            <ComboboxSeparator />
            {tags.map((tag) => (
              <ComboboxItem key={tag} value={tag}>
                <ComboboxItemText>{tag}</ComboboxItemText>
                <ComboboxItemIndicator />
              </ComboboxItem>
            ))}
            <ComboboxCreate
              minLength={2}
              onCreate={async (query) => {
                await saveTag(query);
                setTags((list) => [...list, query]);
                setSelected((list) => [...list, query]);
              }}
            >
              {(state) =>
                state.pending ? (
                  <>
                    <LoaderIcon aria-hidden="true" className="size-4 motion-safe:animate-spin" />
                    Creating “{state.query}”…
                  </>
                ) : (
                  <>
                    <PlusIcon aria-hidden="true" className="size-4 text-primary" />
                    <span className="min-w-0 flex-1">
                      Create “{state.query}”
                      {state.error ? (
                        <span className="block text-xs text-destructive">
                          {(state.error as Error).message}
                        </span>
                      ) : null}
                    </span>
                  </>
                )
              }
            </ComboboxCreate>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

export { ComboboxCreatableTagsDemo };
