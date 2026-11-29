'use client';

import { TokenInput, TokenInputEditor } from '@/components/library/token-input';
import {
  TriggerMenu,
  TriggerMenuContent,
  type TriggerMenuDataItem,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuItem,
  TriggerMenuList,
  TriggerMenuSeparator,
  TriggerMenuStatus,
} from '@/components/library/trigger-menu';

const suggestions = [
  { value: 'alex', label: 'Alex Morgan', group: 'Design' },
  { value: 'sam', label: 'Sam Rivera', group: 'Design' },
  { value: 'casey', label: 'Casey Chen', group: 'Engineering' },
  { value: 'jordan', label: 'Jordan Lee', group: 'Engineering' },
];
const suggestionGroups = ['Design', 'Engineering'] as const;
type GroupedSuggestion = TriggerMenuDataItem & { group: (typeof suggestionGroups)[number] };

function TokenInputGroupsDemo() {
  return (
    <div className="w-full max-w-md">
      <TokenInput>
        <TokenInputEditor aria-label="Team message" placeholder="Type @ to mention someone…" />
        <TriggerMenu triggers={[{ char: '@', type: 'mention', items: suggestions }]}>
          <TriggerMenuContent>
            <TriggerMenuStatus>
              {(state) => (state.count ? `${state.count} suggestions` : '')}
            </TriggerMenuStatus>
            <TriggerMenuEmpty>No teammates match your search.</TriggerMenuEmpty>
            <TriggerMenuList>
              {(state) => {
                const items = state.items as GroupedSuggestion[];
                return suggestionGroups.map((group, index) => {
                  const groupItems = items.filter((item) => item.group === group);
                  if (!groupItems.length) return null;

                  return (
                    <div key={group}>
                      {index > 0 && <TriggerMenuSeparator />}
                      <TriggerMenuGroup>
                        <TriggerMenuGroupLabel>{group}</TriggerMenuGroupLabel>
                        {groupItems.map((item) => (
                          <TriggerMenuItem key={item.value} value={item.value} label={item.label}>
                            {item.label}
                          </TriggerMenuItem>
                        ))}
                      </TriggerMenuGroup>
                    </div>
                  );
                });
              }}
            </TriggerMenuList>
          </TriggerMenuContent>
        </TriggerMenu>
      </TokenInput>
    </div>
  );
}

export { TokenInputGroupsDemo };
