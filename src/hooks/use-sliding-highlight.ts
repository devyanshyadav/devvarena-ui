'use client';

import { type CSSProperties, useCallback, useMemo } from 'react';

export type UseSlidingHighlightOptions = {
  /** Mark eligible descendants with this selector. */
  itemSelector?: string;
  /** Resolve a row when the primitive focuses its parent instead of the row itself. */
  focusItemSelector?: string;
  disabled?: boolean;
  /** Follow a primitive-owned state attribute on eligible items. */
  activeAttribute?: string;
};

function highlightProperties(activeAttribute?: string) {
  const prefix = activeAttribute ? `--sliding-highlight-${activeAttribute}` : '--sliding-highlight';
  return {
    left: `${prefix}-left`,
    top: `${prefix}-top`,
    width: `${prefix}-width`,
    height: `${prefix}-height`,
    opacity: `${prefix}-opacity`,
  };
}

type Clipper = { el: Element; x: boolean; y: boolean };

/** Decorative hover/focus feedback; zero React state or useEffect. */
export function useSlidingHighlight({
  itemSelector = '[data-highlight-item]',
  focusItemSelector,
  disabled = false,
  activeAttribute,
}: UseSlidingHighlightOptions = {}) {
  const properties = useMemo(() => highlightProperties(activeAttribute), [activeAttribute]);
  const highlightStyle = useMemo<CSSProperties>(
    () => ({
      position: 'absolute',
      top: 0,
      left: 0,
      width: `var(${properties.width}, 0px)`,
      height: `var(${properties.height}, 0px)`,
      transform: `translate3d(var(${properties.left}, 0px), var(${properties.top}, 0px), 0)`,
      opacity: `var(${properties.opacity}, 0)`,
      pointerEvents: 'none',
    }),
    [properties],
  );
  const containerRef = useCallback(
    (container: HTMLElement | null) => {
      if (!container || disabled) return;

      const activeSelector = activeAttribute ? `${itemSelector}[${activeAttribute}]` : null;
      const style = container.style;

      let hovered: HTMLElement | null = null;
      let focused: HTMLElement | null = null;
      let observed: HTMLElement | null = null;
      let clippers: Clipper[] = [];
      let visible: boolean | null = null;
      let pLeft = NaN;
      let pTop = NaN;
      let pWidth = NaN;
      let pHeight = NaN;

      const findItem = (target: EventTarget | null) => {
        const item = target instanceof Element ? target.closest<HTMLElement>(itemSelector) : null;
        return item && item !== container && container.contains(item) ? item : null;
      };

      // Programmatic/pointer focus must not pin a popover's initially focused row.
      const findFocusedItem = (target: EventTarget | null) => {
        if (!(target instanceof Element) || !target.matches(':focus-visible')) return null;
        const inner = focusItemSelector ? target.querySelector(focusItemSelector) : null;
        return findItem(inner ?? target);
      };

      const setVisible = (next: boolean) => {
        if (visible === next) return;
        visible = next;
        style.setProperty(properties.opacity, next ? '1' : '0');
      };

      // Runs only when the tracked item changes, so getComputedStyle is not called per frame.
      const track = (item: HTMLElement | null) => {
        if (observed === item) return;
        if (observed) resize?.unobserve(observed);
        if (item) resize?.observe(item);
        observed = item;
        clippers = [];
        for (let el = item?.parentElement; el && el !== container; el = el.parentElement) {
          const { overflowX, overflowY } = getComputedStyle(el);
          const x = overflowX !== 'visible';
          const y = overflowY !== 'visible';
          if (x || y) clippers.push({ el, x, y });
        }
      };

      const measure = () => {
        const item = activeSelector
          ? container.querySelector<HTMLElement>(activeSelector)
          : focused?.matches(itemSelector) && container.contains(focused)
            ? focused
            : hovered;
        const valid = item && container.contains(item) && item.matches(itemSelector);
        track(valid ? item : null);
        if (!valid) return setVisible(false);

        const outer = container.getBoundingClientRect();
        const inner = item.getBoundingClientRect();
        if (!outer.width || !outer.height || !inner.width || !inner.height) {
          return setVisible(false);
        }

        let { left: cLeft, top: cTop, right: cRight, bottom: cBottom } = inner;
        for (const { el, x, y } of clippers) {
          const r = el.getBoundingClientRect();
          if (x) {
            cLeft = Math.max(cLeft, r.left);
            cRight = Math.min(cRight, r.right);
          }
          if (y) {
            cTop = Math.max(cTop, r.top);
            cBottom = Math.min(cBottom, r.bottom);
          }
        }
        if (cRight <= cLeft || cBottom <= cTop) return setVisible(false);

        const scaleX = container.offsetWidth / outer.width;
        const scaleY = container.offsetHeight / outer.height;
        const left = (cLeft - outer.left) * scaleX - container.clientLeft + container.scrollLeft;
        const top = (cTop - outer.top) * scaleY - container.clientTop + container.scrollTop;
        const width = (cRight - cLeft) * scaleX;
        const height = (cBottom - cTop) * scaleY;

        if (left !== pLeft) {
          pLeft = left;
          style.setProperty(properties.left, `${left}px`);
        }
        if (top !== pTop) {
          pTop = top;
          style.setProperty(properties.top, `${top}px`);
        }
        if (width !== pWidth) {
          pWidth = width;
          style.setProperty(properties.width, `${width}px`);
        }
        if (height !== pHeight) {
          pHeight = height;
          style.setProperty(properties.height, `${height}px`);
        }
        setVisible(true);
      };

      const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
      const mutation = new MutationObserver(measure);

      const onPointer = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        const next = findItem(e.type === 'pointerout' ? e.relatedTarget : e.target);
        if (next === hovered) return;
        hovered = next;
        measure();
      };

      const onPointerLeave = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        hovered = null;
        measure();
      };

      const onFocus = (e: FocusEvent) => {
        focused = findFocusedItem(e.type === 'focusin' ? e.target : e.relatedTarget);
        measure();
      };

      resize?.observe(container);
      mutation.observe(container, {
        childList: true,
        subtree: true,
        ...(activeAttribute && {
          attributeFilter: [activeAttribute, 'data-disabled', 'aria-disabled'],
        }),
      });
      container.addEventListener('scroll', measure, { capture: true, passive: true });

      if (!activeSelector) {
        focused = findFocusedItem(document.activeElement);
        container.addEventListener('pointerover', onPointer);
        container.addEventListener('pointermove', onPointer);
        container.addEventListener('pointerout', onPointer);
        container.addEventListener('pointerleave', onPointerLeave);
        container.addEventListener('pointercancel', onPointerLeave);
        container.addEventListener('focusin', onFocus);
        container.addEventListener('focusout', onFocus);
      }
      measure();

      return () => {
        resize?.disconnect();
        mutation.disconnect();
        container.removeEventListener('scroll', measure, true);
        if (!activeSelector) {
          container.removeEventListener('pointerover', onPointer);
          container.removeEventListener('pointermove', onPointer);
          container.removeEventListener('pointerout', onPointer);
          container.removeEventListener('pointerleave', onPointerLeave);
          container.removeEventListener('pointercancel', onPointerLeave);
          container.removeEventListener('focusin', onFocus);
          container.removeEventListener('focusout', onFocus);
        }
        for (const v of Object.values(properties)) style.removeProperty(v);
      };
    },
    [itemSelector, focusItemSelector, disabled, activeAttribute, properties],
  );

  return { containerRef, highlightStyle };
}
