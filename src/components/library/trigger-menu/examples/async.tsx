'use client';

import {
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/library/trigger-menu';

const channels = ['announcements', 'design', 'engineering', 'launches', 'support'];

const channelTrigger: TriggerDefinition = {
  char: '#',
  async items(query, { signal }) {
    await new Promise<void>((resolve, reject) => {
      signal.throwIfAborted();
      const cancel = () => {
        clearTimeout(timer);
        reject(signal.reason);
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', cancel);
        resolve();
      }, 400);
      signal.addEventListener('abort', cancel, { once: true });
    });

    const term = query.toLowerCase();
    return channels.filter((name) => name.includes(term));
  },
};

const triggers = [channelTrigger];

function TriggerMenuAsyncDemo() {
  return (
    <div className="w-full max-w-md">
      <TriggerMenu triggers={triggers}>
        <TriggerMenuInput
          aria-label="Channel reference"
          placeholder="Type # to look up a channel…"
        />
        <TriggerMenuStatus />
        <TriggerMenuContent>
          <TriggerMenuEmpty>
            {({ loading }) => (loading ? 'Finding channels…' : 'No matching channels.')}
          </TriggerMenuEmpty>
          <TriggerMenuList />
        </TriggerMenuContent>
      </TriggerMenu>
    </div>
  );
}

export { TriggerMenuAsyncDemo };
