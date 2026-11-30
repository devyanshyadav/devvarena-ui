import type { createAgent } from '@ui-sdk/react/agent';
import type { HistoryEntry } from '@ui-sdk/react/history';
import { elementOf, type ObservedChange } from '@ui-sdk/react/observe';

export type PreviewHistoryEntry = HistoryEntry & { readOnly?: boolean };

type Agent = ReturnType<typeof createAgent>;

function setter(key: string) {
  return `set${key.charAt(0).toUpperCase()}${key.slice(1)}`;
}

function sameTarget(a: Pick<HistoryEntry, 'ref' | 'key'>, b: Pick<HistoryEntry, 'ref' | 'key'>) {
  return a.ref === b.ref && a.key === b.key;
}

function sameValue(a: unknown, b: unknown) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return false;
  }
}

export function createPreviewAgentHistory(agent: Agent, within: () => HTMLElement | null) {
  const entries: PreviewHistoryEntry[] = [];
  const listeners = new Set<() => void>();
  let position = 0;
  let nextId = 0;
  let restoring = false;
  let destroyed = false;
  let replaying: HistoryEntry | undefined;
  const pending: ObservedChange[] = [];

  const emit = () => {
    for (const listener of listeners) listener();
  };

  function controlFor(ref: string) {
    const element = elementOf(ref);
    if (!element || !within()?.contains(element)) return;
    return agent.snapshot().find((control) => control.ref === ref && !control.offPage);
  }

  function isRecordable(change: ObservedChange) {
    return (
      change.previous !== undefined &&
      change.value !== undefined &&
      change.previous !== '[redacted]' &&
      change.value !== '[redacted]' &&
      !sameValue(change.previous, change.value) &&
      controlFor(change.ref) !== undefined
    );
  }

  function record(change: ObservedChange) {
    entries.length = position;
    entries.push({
      id: String(++nextId),
      ref: change.ref,
      label: change.label ?? change.component,
      key: change.key,
      value: change.value,
      previous: change.previous,
      source: change.source,
      reason: change.reason,
      readOnly: !controlFor(change.ref)?.actions.includes(setter(change.key)),
    });
    position = entries.length;
    emit();
  }

  const unsubscribe = agent.subscribe((change) => {
    if (destroyed || (change.source === 'agent' && replaying && sameTarget(replaying, change)))
      return;
    if (!isRecordable(change)) return;
    if (restoring) {
      pending.push(change);
      return;
    }
    record(change);
  });

  function finishRestore() {
    restoring = false;
    for (const change of pending.splice(0)) record(change);
    emit();
  }

  async function restore(entry: HistoryEntry, value: unknown) {
    if (destroyed) return false;
    const control = controlFor(entry.ref);
    if (!control) return false;
    if (sameValue(control[entry.key], value)) return true;
    if (!control.actions.includes(setter(entry.key))) return false;

    replaying = entry;
    try {
      const result = await agent.act({
        steps: [{ ref: entry.ref, action: setter(entry.key), args: [value] }],
      });
      if (!result.ok || destroyed) return false;
      if (sameValue(controlFor(entry.ref)?.[entry.key], value)) return true;
      // A controlled wrapper may apply the SDK callback on the next React commit.
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
      return !destroyed && sameValue(controlFor(entry.ref)?.[entry.key], value);
    } catch {
      return false;
    } finally {
      replaying = undefined;
    }
  }

  function valueBefore(index: number, entry: HistoryEntry) {
    const earlier = entries.slice(0, index).filter((candidate) => sameTarget(candidate, entry));
    if (!earlier.at(-1)?.reverted) return entry.previous;
    const active = earlier.findLast((candidate) => !candidate.reverted);
    return active ? active.value : (earlier[0] ?? entry).previous;
  }

  async function seek(to: number) {
    if (restoring || destroyed) return [];
    const target = Math.max(0, Math.min(entries.length, Math.trunc(to)));
    if (!Number.isFinite(target)) return [];
    restoring = true;
    try {
      while (!destroyed && position !== target) {
        const backwards = position > target;
        const index = backwards ? position - 1 : position;
        const entry = entries[index];
        const value = backwards ? valueBefore(index, entry) : entry.value;
        if (
          pending.length ||
          (!entry.readOnly && !entry.reverted && !(await restore(entry, value)))
        ) {
          return [{ ref: entry.ref, key: entry.key, value }];
        }
        position += backwards ? -1 : 1;
      }
      return [];
    } finally {
      finishRestore();
    }
  }

  async function undoSource(source: string) {
    if (restoring || destroyed) return [];
    restoring = true;
    const failures: { ref: string; key: string; value: unknown }[] = [];
    const applied = entries.slice(0, position);
    const handled = new Set<HistoryEntry>();
    try {
      for (const entry of applied.toReversed()) {
        if (destroyed) break;
        if (entry.readOnly || entry.reverted || entry.source !== source || handled.has(entry))
          continue;
        const related = applied.filter((candidate) => sameTarget(candidate, entry));
        const candidates = related.filter(
          (candidate) => !candidate.reverted && candidate.source === source,
        );
        for (const candidate of candidates) handled.add(candidate);
        const latest = related.findLast((candidate) => !candidate.reverted);
        const kept = related.findLast(
          (candidate) => !candidate.reverted && candidate.source !== source,
        );
        const value = kept ? kept.value : related[0].previous;
        // A newer change from a different source already owns the current value.
        if (!pending.length && (latest?.source !== source || (await restore(entry, value)))) {
          for (const candidate of candidates) candidate.reverted = true;
        } else {
          failures.push({ ref: entry.ref, key: entry.key, value });
        }
      }
      return failures;
    } finally {
      finishRestore();
    }
  }

  return {
    entries: () => entries as readonly PreviewHistoryEntry[],
    position: () => position,
    seek,
    undoSource,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    clear() {
      if (restoring) return;
      entries.length = 0;
      position = 0;
      emit();
    },
    destroy() {
      destroyed = true;
      unsubscribe();
      pending.length = 0;
      listeners.clear();
    },
  };
}
