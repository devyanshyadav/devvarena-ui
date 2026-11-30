import { afterEach, expect, test } from 'bun:test';
import { clipboard } from '../src/components/library/clipboard/clipboard';

const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
afterEach(() => {
  if (descriptor) Object.defineProperty(globalThis, 'navigator', descriptor);
  else Reflect.deleteProperty(globalThis, 'navigator');
});
function mockClipboard(writeText) {
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: { clipboard: { writeText } },
  });
}
test('success copies the exact text and resets feedback', async () => {
  const writes = [];
  mockClipboard(async (text) => {
    writes.push(text);
  });
  const instance = clipboard({ id: 'clipboard-test', value: 'hello\nworld', resetAfter: 5 });
  try {
    await instance.api.copy();
    expect(writes).toEqual(['hello\nworld']);
    expect(instance.get().status).toBe('copied');
    await new Promise((resolve) => setTimeout(resolve, 15));
    expect(instance.get().status).toBe('idle');
  } finally {
    instance.destroy();
  }
});
test('clipboard failures report errors and can retry', async () => {
  const error = new Error('Denied');
  mockClipboard(async () => {
    throw error;
  });
  const errors = [];
  const instance = clipboard({
    id: 'clipboard-test',
    value: '',
    onCopyError: (cause) => errors.push(cause),
    resetAfter: 0,
  });
  try {
    await instance.api.copy();
    expect(instance.get().status).toBe('error');
    expect(errors).toEqual([error]);
    mockClipboard(async () => {});
    await instance.api.copy();
    expect(instance.get().status).toBe('copied');
  } finally {
    instance.destroy();
  }
});
test('blocks duplicate writes and discards stale completions after value changes', async () => {
  let finish;
  let writes = 0;
  let successes = 0;
  mockClipboard(() => {
    writes++;
    return new Promise((resolve) => {
      finish = resolve;
    });
  });
  const instance = clipboard({
    id: 'clipboard-test',
    value: 'old',
    onCopySuccess: () => {
      successes++;
    },
  });
  try {
    const copying = instance.api.copy();
    await instance.api.copy();
    expect(writes).toBe(1);
    instance.setOptions({ value: 'new' });
    finish();
    await copying;
    expect(instance.get().status).toBe('idle');
    expect(successes).toBe(0);
  } finally {
    instance.destroy();
  }
});
test('destroy suppresses pending completion callbacks', async () => {
  let finish;
  let successes = 0;
  mockClipboard(
    () =>
      new Promise((resolve) => {
        finish = resolve;
      }),
  );
  const instance = clipboard({
    id: 'clipboard-test',
    value: 'text',
    onCopySuccess: () => {
      successes++;
    },
  });
  const copying = instance.api.copy();
  instance.destroy();
  finish();
  await copying;
  expect(successes).toBe(0);
});

test('copy remains pending until the clipboard operation resolves', async () => {
  let finish;
  mockClipboard(
    () =>
      new Promise((resolve) => {
        finish = resolve;
      }),
  );
  const instance = clipboard({ id: 'clipboard-pending', value: 'text', resetAfter: 0 });
  try {
    const copying = instance.api.copy();
    expect(instance.get().status).toBe('pending');
    finish();
    await copying;
    expect(instance.get().status).toBe('copied');
  } finally {
    instance.destroy();
  }
});

test('completion uses current callbacks after options change', async () => {
  let finish;
  mockClipboard(
    () =>
      new Promise((resolve) => {
        finish = resolve;
      }),
  );
  const calls = [];
  const instance = clipboard({
    id: 'clipboard-callbacks',
    value: 'text',
    resetAfter: 0,
    onCopySuccess: () => calls.push('old'),
  });
  try {
    const copying = instance.api.copy();
    instance.setOptions({
      value: 'text',
      resetAfter: 0,
      onCopySuccess: (value) => calls.push(value),
    });
    finish();
    await copying;
    expect(calls).toEqual(['text']);
  } finally {
    instance.destroy();
  }
});

test('an undefined rejection is still a failed copy', async () => {
  mockClipboard(() => Promise.reject(undefined));
  const errors = [];
  const instance = clipboard({
    id: 'clipboard-error',
    value: 'text',
    resetAfter: 0,
    onCopyError: (error) => errors.push(error),
  });
  try {
    await instance.api.copy();
    expect(instance.get().status).toBe('error');
    expect(errors).toEqual([undefined]);
  } finally {
    instance.destroy();
  }
});

test('disabled trigger blocks the shared copy action and can be enabled again', async () => {
  const writes = [];
  mockClipboard(async (value) => {
    writes.push(value);
  });
  const instance = clipboard({ id: 'clipboard-disabled', value: 'text', resetAfter: 0 });
  try {
    instance.part('trigger', { id: 'copy-trigger', disabled: true });
    await instance.api.copy();
    expect(writes).toEqual([]);
    expect(instance.get().status).toBe('idle');
    instance.part('trigger', { id: 'copy-trigger', disabled: false });
    await instance.api.copy();
    expect(writes).toEqual(['text']);
    expect(instance.get().status).toBe('copied');
  } finally {
    instance.destroy();
  }
});
