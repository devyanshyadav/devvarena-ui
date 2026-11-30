import {
  createRovingFocus,
  createSwipeActions,
  css,
  definePrimitive,
  live,
  type SwipeDraft,
  type SwipeOpen,
  type SwipeSide,
  selects,
} from '@ui-sdk/core';

const INTERACTIVE_SELECTOR = 'button,a,input,select,textarea,[role="button"]';

type SwipeState = {
  open: SwipeOpen | null;
  swiping: SwipeDraft | null;
  focused: string | null;
};

const swipePrimitive = definePrimitive({
  name: 'notification-inbox-swipe',
  state: (): SwipeState => ({ open: null, swiping: null, focused: null }),
  live: ['swiping'],
  api(context) {
    const roving = createRovingFocus<SwipeState, { value: string }>(context, {
      slot: 'row',
      key: 'focused',
    });
    const swipe = createSwipeActions<SwipeState>(context, {
      key: 'open',
      draft: 'swiping',
    });
    return {
      roving,
      swipe,
      openRow: (row: string, side: SwipeSide = 'end') => swipe.show(row, side),
      closeRow: () => swipe.close(),
    };
  },
  slots: (slot) => ({
    row: slot<{ value: string }>({
      props: { value: 'string' },
      selects: selects({ focused: ({ key }) => [key, null] }),
      state: (state, { key }) => ({ open: state.open?.key === key }),
      attrs: (state, part) => ({
        tabindex: part.api.roving.tabIndex(state, part),
      }),
      on: {
        pointerdown: (event, { el, api, key }) => {
          if (el && !(event.target as Element).closest(INTERACTIVE_SELECTOR)) {
            api.swipe.pointerdown(event, key, el);
          }
        },
        keydown: (event, { el, api, key }) =>
          api.swipe.keydown(event, key) ||
          (event.target === el && el ? api.roving.keydown(event, el) : false),
      },
      bind: (el, part) => {
        const offRoving = part.api.roving.bind(el, part);
        const offSwipe = part.api.swipe.bindRow(el, part.key);
        return () => {
          offRoving();
          offSwipe();
        };
      },
    }),
    content: slot<{ value: string }>({
      props: { value: 'string' },
      attrs: () => ({
        style: css({ transform: 'translateX(var(--swipe-x, 0px))' }),
      }),
      live: live((state, { api, key }) => api.swipe.contentAttrs(state, key)),
    }),
    actions: slot<{ id: string; row: string; side: SwipeSide }>({
      props: { row: 'string', side: 'string' },
      attrs: (state, { api, props }) => api.swipe.actionsAttrs(state, props.row, props.side),
      bind: (el, { api, props }) => api.swipe.bindActions(el, props.row, props.side),
    }),
    toggle: slot<{ value: string; actionsLabel?: string }>({
      props: { value: 'string', actionsLabel: 'string' },
      attrs: (state, { key, props }) => ({
        'aria-expanded': String(state.open?.key === key),
        'data-open': state.open?.key === key ? '' : undefined,
        'aria-label': `${state.open?.key === key ? 'Hide' : 'Show'} ${(props.actionsLabel ?? 'Notification actions').toLowerCase()}`,
      }),
      on: {
        click: (_event, { api, key }) => {
          if (api.swipe.open()?.key === key) api.swipe.close();
          else api.swipe.show(key, 'end');
        },
      },
    }),
  }),
  agent: { actions: ['closeRow'] },
});

export { swipePrimitive };
