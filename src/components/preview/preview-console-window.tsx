'use client';

import {
  bindDrag,
  createChange,
  createResize,
  definePrimitive,
  dragThreshold,
  type ResizeBox,
  type ResizeDraft,
  type ResizeHandle,
} from '@ui-sdk/core';
import { createParts } from '@ui-sdk/react/primitive';

const key = 'console';
export const consoleViewportInset = 16;
const step = 4;

function viewportBounds() {
  return {
    left: consoleViewportInset,
    top: consoleViewportInset,
    right: window.innerWidth - consoleViewportInset,
    bottom: window.innerHeight - consoleViewportInset,
  };
}
const initialBox = { x: 0, y: 0, width: 0, height: 0 };

const consoleWindow = definePrimitive({
  name: 'preview-console-window',
  state: () => ({
    box: initialBox,
    draft: null as ResizeDraft | null,
  }),
  api: (context) => {
    const change = createChange(context);
    const resize = createResize(context, {
      boxes: ({ box }) => ({ [key]: box }),
      draft: 'draft',
      set: (boxes, details) => change('box', boxes[key], details),
      min: () => {
        const { left, top, right, bottom } = viewportBounds();
        return {
          width: Math.max(1, Math.min(320, right - left)),
          height: Math.max(1, Math.min(240, bottom - top)),
        };
      },
      bounds: viewportBounds,
      step: () => step,
      label: () => 'Agent Console',
    });

    function moveBy(start: ResizeBox, dx: number, dy: number) {
      const { left, top, right, bottom } = viewportBounds();
      const x = Math.max(left, Math.min(right - start.width, start.x + dx));
      const y = Math.max(top, Math.min(bottom - start.height, start.y + dy));
      const current = context.store.get().box;
      if (current.x !== x || current.y !== y) resize.resizeTo(key, { ...start, x, y });
    }

    let stopMove: (() => void) | undefined;
    context.onDestroy(() => stopMove?.());

    return {
      resize,
      move(event: PointerEvent, el: HTMLElement) {
        stopMove?.();
        const start = context.store.get().box;
        stopMove = bindDrag(el, event, {
          threshold: dragThreshold,
          cancelOnEscape: true,
          onMove(sample) {
            moveBy(start, sample.x - event.clientX, sample.y - event.clientY);
          },
          onEnd(_event, canceled) {
            stopMove = undefined;
            if (canceled) resize.resizeTo(key, start);
          },
        });
      },
      nudge(event: KeyboardEvent) {
        const distance = event.shiftKey ? step * 10 : step;
        const dx =
          event.key === 'ArrowLeft' ? -distance : event.key === 'ArrowRight' ? distance : 0;
        const dy = event.key === 'ArrowUp' ? -distance : event.key === 'ArrowDown' ? distance : 0;
        if (!dx && !dy) return;
        event.preventDefault();
        moveBy(context.store.get().box, dx, dy);
      },
      reset: () => resize.resizeTo(key, initialBox),
      measure(handle: HTMLElement) {
        if (context.store.get().box.width) return;
        const panel = handle.closest<HTMLElement>('[data-console-window]');
        if (!panel) return;
        const { offsetWidth: width, offsetHeight: height } = panel;
        const { right, bottom } = viewportBounds();
        resize.resizeTo(key, {
          x: right - width,
          y: bottom - height,
          width,
          height,
        });
      },
    };
  },
  slots: (slot) => {
    function handle(direction: ResizeHandle) {
      return slot({
        attrs: (_, { api }) => api.resize.handleAttrs(direction),
        on: {
          pointerdown(event, { el, api }) {
            if (!el || event.button !== 0) return;
            api.measure(el);
            if (direction === 'move') api.move(event, el);
            else api.resize.pointerdown(event, key, direction, el);
          },
          dblclick(_event, { api }) {
            if (direction === 'move') api.reset();
          },
          keydown(event, { el, api }) {
            if (!el || !event.key.startsWith('Arrow')) return;
            api.measure(el);
            if (direction === 'move') api.nudge(event);
            else api.resize.keydown(event, key, direction);
          },
        },
      });
    }

    return {
      root: slot({
        state: (state, { api }) => api.resize.box(state, key),
      }),
      moveHandle: handle('move'),
      resizeHandle: handle('nw'),
    };
  },
});

const {
  Root: ConsoleWindow,
  MoveHandle: ConsoleMoveHandle,
  ResizeHandle: ConsoleResizeHandle,
} = createParts(consoleWindow, { root: 'div', moveHandle: 'button', resizeHandle: 'button' });

export { ConsoleMoveHandle, ConsoleResizeHandle, ConsoleWindow };
