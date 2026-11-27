'use client';

import { useAsyncOptions } from '@ui-sdk/react/async-options';
import { useState } from 'react';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandStatus,
} from '@/components/library/command';
import { RefreshIcon, ServerIcon, ShieldCheckIcon } from '@/components/library/soft-icons';
import { ValueTransition } from '@/hooks/use-value-transition';

type TaskItem = {
  value: string;
  label: string;
  group: string;
};

const allTasks: TaskItem[] = [
  { value: 'reindex', label: 'Rebuild search index', group: 'Search' },
  { value: 'purge-cdn', label: 'Purge edge CDN cache', group: 'Edge' },
  { value: 'rotate-keys', label: 'Rotate webhook signing keys', group: 'Security' },
  { value: 'sync-billing', label: 'Recalculate workspace usage', group: 'Billing' },
  { value: 'verify-ssl', label: 'Verify custom domain TLS', group: 'Security' },
];

function searchTasks(query: string, { signal }: { signal: AbortSignal }) {
  return new Promise<{ items: TaskItem[]; hasMore: boolean }>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      const needle = query.trim().toLowerCase();
      const matched = allTasks.filter(
        (task) =>
          task.label.toLowerCase().includes(needle) || task.group.toLowerCase().includes(needle),
      );
      resolve({ items: matched, hasMore: false });
    }, 280);
    signal.addEventListener('abort', () => {
      window.clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

function CommandAsyncPendingDemo() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('Search async tasks and select one to see pending state.');
  const results = useAsyncOptions(searchTasks, { immediate: true });

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="rounded-lg border border-border bg-card p-2 shadow-sm">
        <Command
          filter={false}
          query={query}
          onQueryChange={(next) => {
            setQuery(next);
            results.setQuery(next);
          }}
          status={results.status}
          pendingAnnouncement="Running maintenance task"
          onAction={async (value) => {
            await new Promise<void>((resolve) => setTimeout(resolve, 900));
            const task = allTasks.find((t) => t.value === value);
            setResult(`Completed: ${task?.label ?? value}.`);
          }}
        >
          <CommandInput
            variant="outline"
            aria-label="Search maintenance tasks"
            placeholder="Search maintenance tasks…"
          />
          <CommandEmpty>
            {(state) => (state.empty && !state.loading ? `No tasks match "${state.query}".` : null)}
          </CommandEmpty>
          <CommandList>
            {(results.items as TaskItem[]).map((task) => (
              <CommandItem key={task.value} value={task.value} label={task.label}>
                <CommandItemIcon>
                  {task.group === 'Security' ? (
                    <ShieldCheckIcon />
                  ) : task.group === 'Edge' ? (
                    <ServerIcon />
                  ) : (
                    <RefreshIcon />
                  )}
                </CommandItemIcon>
                <CommandItemText>{task.label}</CommandItemText>
                <span className="ms-auto text-xs text-muted-foreground">{task.group}</span>
              </CommandItem>
            ))}
          </CommandList>
          <CommandStatus>
            {(state) => (
              <ValueTransition
                value={
                  state.loading
                    ? 'Searching tasks…'
                    : `${results.items.length} task${results.items.length === 1 ? '' : 's'} available`
                }
              />
            )}
          </CommandStatus>
        </Command>
      </div>

      <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
        {result}
      </p>
    </div>
  );
}

export { CommandAsyncPendingDemo };
