'use client';

import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { UserIcon } from '@/components/library/soft-icons';
import {
  TokenInput,
  TokenInputEditor,
  TriggerMenu,
  TriggerMenuContent,
  type TriggerMenuDataItem,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/library/token-input';

const people = [
  { value: 'alex', label: 'Alex Morgan' },
  { value: 'sam', label: 'Sam Rivera', icon: <UserIcon /> },
  { value: 'casey', label: 'Casey Chen' },
];

const mentionIcons = new Map(people.map(({ value, icon }) => [value, icon]));

export function TokenInputDemo() {
  return (
    <Field className="grid w-full max-w-md gap-2">
      <FieldLabel className="text-sm font-medium">Project message</FieldLabel>
      <TokenInput tokenDeletion="select" getTokenIcon={(token) => mentionIcons.get(token.value)}>
        <TokenInputEditor placeholder="Write a message…" />
        <TriggerMenu triggers={[{ char: '@', type: 'mention', items: people }]}>
          <TriggerMenuContent>
            <TriggerMenuList>
              {(state) =>
                (state.items as TriggerMenuDataItem[]).map(({ value, label }) => (
                  <TriggerMenuItem
                    key={value}
                    value={value}
                    label={label}
                    icon={mentionIcons.get(value)}
                  />
                ))
              }
            </TriggerMenuList>
          </TriggerMenuContent>
        </TriggerMenu>
      </TokenInput>
      <FieldDescription className="text-xs text-muted-foreground">
        Type @ to mention a teammate.
      </FieldDescription>
    </Field>
  );
}
