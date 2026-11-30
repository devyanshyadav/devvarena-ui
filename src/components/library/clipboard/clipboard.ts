import { createChange, definePrimitive } from '@ui-sdk/core';

export type CopyStatus = 'idle' | 'pending' | 'copied' | 'error';
type ClipboardOptions = {
  value: string;
  resetAfter?: number;
  onCopySuccess?: (value: string) => void;
  onCopyError?: (error: unknown) => void;
};

const clipboard = definePrimitive({
  name: 'clipboard',
  options: {
    value: 'string',
    resetAfter: 'number',
    onCopySuccess: 'callback',
    onCopyError: 'callback',
  },
  state: (_options: ClipboardOptions): { status: CopyStatus } => ({ status: 'idle' }),
  api(context) {
    const change = createChange(context);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let generation = 0;
    // Feedback may reset while a write is still in flight.
    let pending = false;
    let value = context.options().value;
    context.onOptions((options) => {
      if (options.value === value) return;
      value = options.value;
      generation++;
      clearTimeout(timer);
      change('status', 'idle', { reason: 'reset' });
    });
    context.onDestroy(() => {
      generation++;
      clearTimeout(timer);
    });
    return {
      async copy(event?: Event) {
        if (pending) return;
        const triggers = Array.from(context.parts()).filter((part) => part.slot === 'trigger');
        if (triggers.length && triggers.every((part) => part.props.disabled)) return;
        const options = context.options();
        const request = generation;
        pending = true;
        clearTimeout(timer);
        change('status', 'pending', { reason: 'copy', event });
        let status: 'copied' | 'error' = 'copied';
        let error: unknown;
        try {
          await navigator.clipboard.writeText(options.value);
        } catch (cause) {
          status = 'error';
          error = cause;
        } finally {
          pending = false;
        }
        if (request !== generation) return;
        change('status', status, {
          reason: status === 'error' ? 'copy-error' : 'copy-success',
        });
        const duration = context.options().resetAfter ?? 2000;
        if (Number.isFinite(duration) && duration > 0)
          timer = setTimeout(() => change('status', 'idle', { reason: 'timeout' }), duration);
        const callbacks = context.options();
        if (status === 'error') callbacks.onCopyError?.(error);
        else callbacks.onCopySuccess?.(options.value);
      },
    };
  },
  slots: (slot) => ({
    root: slot({
      state: (state) => ({ status: state.status }),
      attrs: (state) => ({ 'data-state': state.status }),
    }),
    trigger: slot<{ disabled?: boolean }, { status: CopyStatus }>({
      props: { disabled: 'boolean' },
      state: (state) => ({ status: state.status }),
      attrs: (state, { props }) => ({
        type: 'button',
        disabled: props.disabled ? '' : undefined,
        'data-state': state.status,
        'data-pending': state.status === 'pending' ? '' : undefined,
        'aria-disabled': state.status === 'pending' ? 'true' : undefined,
        'aria-busy': state.status === 'pending' ? 'true' : undefined,
      }),
      press: ({ api }, event) => api.copy(event),
    }),
    icon: slot({
      state: (state) => ({ status: state.status }),
    }),
    label: slot({
      state: (state) => ({ status: state.status }),
    }),
    status: slot({
      state: (state) => ({ status: state.status }),
      role: 'status',
    }),
  }),
  agent: { actions: ['copy'] },
});

export { clipboard };
