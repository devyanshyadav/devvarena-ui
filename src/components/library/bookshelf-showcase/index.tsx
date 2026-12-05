'use client';

import {
  bindDrag,
  createChange,
  createReorder,
  definePrimitive,
  type ReorderDraft,
} from '@ui-sdk/core';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/react/accordion';
import { createParts } from '@ui-sdk/react/primitive';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type BookItem = {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  /** Theme-token surface and ink classes shared by the cover, spine and top. */
  tone: string;
  artwork?: ReactNode;
};

export const DEFAULT_BOOKS: BookItem[] = [
  {
    id: 'grid-systems',
    title: 'Grid Systems',
    author: 'Josef Müller-Brockmann',
    tone: 'bg-chart-5 text-primary-foreground',
    artwork: (
      <svg viewBox="0 0 80 80" className="size-20" aria-hidden="true">
        <rect x="6" y="6" width="32" height="32" rx="4" fill="currentColor" fillOpacity="0.9" />
        <rect x="44" y="6" width="30" height="14" rx="3" fill="currentColor" fillOpacity="0.35" />
        <rect x="44" y="24" width="30" height="14" rx="3" fill="currentColor" fillOpacity="0.55" />
        <rect x="6" y="44" width="68" height="30" rx="4" fill="currentColor" fillOpacity="0.25" />
      </svg>
    ),
  },
  {
    id: 'type-matters',
    title: 'Type Matters',
    author: 'Jim Williams',
    tone: 'bg-secondary text-secondary-foreground',
    artwork: (
      <span className="font-serif text-6xl leading-none font-bold tracking-tighter">Aa</span>
    ),
  },
  {
    id: 'design-systems',
    title: 'Design Systems',
    author: 'Alla Kholmatova',
    tone: 'bg-primary text-primary-foreground',
    artwork: (
      <svg viewBox="0 0 80 80" className="size-20" aria-hidden="true">
        <circle
          cx="40"
          cy="40"
          r="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeOpacity="0.35"
        />
        <circle
          cx="40"
          cy="40"
          r="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeOpacity="0.7"
        />
        <circle cx="40" cy="40" r="7" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'app-icon-book',
    title: 'App Icon Book',
    subtitle: 'The iOS',
    author: 'Michael Flarup',
    tone: 'bg-background text-card-foreground',
    artwork: (
      <span className="relative block size-24 overflow-hidden rounded-[22px] bg-muted shadow-inner">
        <span className="absolute -top-4 -left-4 size-20 rounded-full bg-chart-5 opacity-90 blur-sm" />
        <span className="absolute -top-4 -right-4 size-20 rounded-full bg-chart-3 opacity-90 blur-sm" />
        <span className="absolute -bottom-4 -left-4 size-20 rounded-full bg-chart-1 opacity-90 blur-sm" />
        <span className="absolute -right-4 -bottom-4 size-20 rounded-full bg-chart-2 opacity-90 blur-sm" />
        <span className="absolute inset-0 bg-radial from-background/55 to-transparent to-65%" />
      </span>
    ),
  },
  {
    id: 'principles-ux',
    title: 'Principles of UX',
    author: 'Don Norman',
    tone: 'bg-chart-1 text-primary-foreground',
    artwork: (
      <svg viewBox="0 0 80 80" className="size-20" aria-hidden="true">
        <path d="M10 40 A30 30 0 0 1 40 10 L40 40 Z" fill="currentColor" fillOpacity="0.9" />
        <circle cx="56" cy="24" r="12" fill="currentColor" fillOpacity="0.45" />
        <rect x="12" y="48" width="56" height="20" rx="10" fill="currentColor" fillOpacity="0.3" />
      </svg>
    ),
  },
  {
    id: 'how-to',
    title: 'How To',
    author: 'Michael Bierut',
    tone: 'bg-chart-2 text-primary-foreground',
    artwork: <span className="font-serif text-6xl leading-none font-bold opacity-90">?</span>,
  },
];
type ShelfOptions = { defaultValue?: string[] };
type ShelfState = { value: string[]; moving: ReorderDraft | null };

const shelf = definePrimitive({
  name: 'bookshelf',
  options: { defaultValue: 'list' },
  state: (options: ShelfOptions): ShelfState => ({
    value: options.defaultValue ?? [],
    moving: null,
  }),
  api: (context) => {
    const change = createChange(context);
    return {
      reorder: createReorder<ShelfState>(context, {
        slot: 'book',
        key: 'value',
        draft: 'moving',
        orientation: () => 'horizontal',
        set: (value, details) => change('value', value, details),
      }),
    };
  },
  slots: (slot) => ({
    // biome-ignore lint/complexity/noBannedTypes: ui-sdk empty slot props
    root: slot<{}, { order: string[] }>({
      state: (state, { api }) => ({ order: api.reorder.order(state) }),
    }),
    book: slot<{ value: string }>({
      props: { value: 'string' },
      attrs: (state, { api, key }) => ({
        'data-dragging': api.reorder.dragging(state, key) ? '' : undefined,
        'data-grabbed': state.moving?.key === key && !state.moving.pointer ? '' : undefined,
      }),
      on: {
        keydown: (event, { api, key, store }) => {
          // Enter opens a resting book; Space picks it up.
          if (event.key !== 'Enter' || store.get().moving) api.reorder.keydown(event, key);
        },
        pointerdown: (event, { api, key }) => {
          const trigger = (event.target as Element).closest('button');
          if (!trigger || event.pointerType === 'touch' || event.button !== 0 || !event.isPrimary)
            return;

          // Capture on the trigger so a press without a drag still activates it.
          bindDrag(trigger, event, {
            threshold: 8,
            onStart() {
              api.reorder.pointerdown(event, key);
              return false;
            },
            onMove() {},
            onEnd() {},
          });
        },
      },
      bind: (el, part) => part.api.reorder.bind(el, part),
    }),
  }),
});

const { Root: ShelfRoot, Book: ShelfBook } = createParts(shelf, { root: 'div', book: 'div' });

const motion = 'duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';
const face = 'absolute backface-hidden';
const shade = 'bg-linear-to-r from-white/10 to-black/5';
const sideFace = cn(face, 'top-0 left-[calc((var(--book-w)-var(--book-d))/2)] h-full w-(--book-d)');

function Book({ book }: { book: BookItem }) {
  const title = book.subtitle ? `${book.subtitle} ${book.title}` : book.title;

  return (
    <ShelfBook
      value={book.id}
      className={cn(
        // Each slot is its own 3D scene: books stack by z-index and can never cut through each other.
        'group/slot relative z-0 select-none perspective-[1400px]',
        // Follows the hand without sinking through the shelf.
        '[--lift:clamp(-3.5rem,var(--drag-y,0px),0.5rem)] [translate:var(--drag-x,0px)_var(--lift)]',
        // On release it glides into the gap, staying on top until it lands.
        'transition-[translate,scale,rotate,z-index] duration-300 ease-in-out motion-reduce:transition-none',
        'data-grabbed:z-20 data-grabbed:-translate-y-6',
        'data-dragging:z-20 data-dragging:scale-108 data-dragging:rotate-3 data-dragging:transition-[scale,rotate]',
      )}
    >
      <AccordionItem
        value={book.id}
        className={cn(
          'group/book relative h-(--book-h) w-(--book-d) transform-3d transition-[width] data-open:w-(--book-w)',
          'before:pointer-events-none before:absolute before:inset-x-1 before:top-full before:h-2 before:rounded-[50%] before:bg-foreground/15 before:blur-[3px] dark:before:bg-background/50 group-data-dragging/slot:before:hidden group-data-grabbed/slot:before:hidden',
          motion,
        )}
      >
        <AccordionHeader className="m-0 h-full transform-3d">
          <AccordionTrigger
            aria-label={`${book.title} by ${book.author}`}
            className="relative block size-full cursor-grab outline-none transform-3d focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring active:cursor-grabbing"
          >
            <span
              className={cn(
                'absolute top-0 left-1/2 -ml-[calc(var(--book-w)/2)] block h-full w-(--book-w) transform-3d transition-transform',
                '[transform:rotateY(80deg)] group-data-dragging/slot:[transform:rotateY(40deg)] group-data-open/book:[transform:rotateY(22deg)]',
                motion,
              )}
            >
              {/* Front cover */}
              <span
                className={cn(
                  face,
                  'inset-0 flex flex-col rounded-s-xs rounded-e-md p-5 [transform:translateZ(calc(var(--book-d)/2))]',
                  'after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-135 after:from-background/15 after:to-transparent after:to-60% dark:after:from-foreground/10',
                  shade,
                  book.tone,
                )}
              >
                <span className="flex flex-1 items-center justify-center">{book.artwork}</span>
                <span className="text-center">
                  {book.subtitle && (
                    <span className="block text-xs italic opacity-80">{book.subtitle}</span>
                  )}
                  <span className="block text-base leading-tight font-extrabold tracking-tight uppercase">
                    {book.title}
                  </span>
                  <span className="block pt-1 text-[10px] opacity-70">{book.author}</span>
                </span>
              </span>
              {/* Spine */}
              <span
                className={cn(
                  sideFace,
                  'flex justify-center py-5 [transform:rotateY(-90deg)_translateZ(calc(var(--book-w)/2))]',
                  shade,
                  book.tone,
                )}
              >
                <span className="truncate text-sm font-semibold tracking-wide [writing-mode:vertical-rl]">
                  {title}
                </span>
              </span>
              {/* Pages */}
              <span
                className={cn(
                  sideFace,
                  'bg-card bg-[repeating-linear-gradient(90deg,transparent_0_2px,var(--border)_2px_3px)] [transform:rotateY(90deg)_translateZ(calc(var(--book-w)/2-3px))]',
                )}
              />
              {/* Top */}
              <span
                className={cn(
                  face,
                  'top-[calc(var(--book-d)/-2)] left-0 h-(--book-d) w-(--book-w) brightness-105 [transform:rotateX(90deg)]',
                  book.tone,
                )}
              />
            </span>
          </AccordionTrigger>
        </AccordionHeader>

        <AccordionPanel
          className={cn(
            'absolute top-full left-1/2 mt-8 w-(--book-w) -translate-x-1/2 text-center text-xs text-muted-foreground',
            'group-data-dragging/slot:invisible group-data-grabbed/slot:invisible',
            'transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0',
            motion,
          )}
        >
          <span className="block font-medium text-foreground">{book.title}</span>
          <span className="block">{book.author}</span>
        </AccordionPanel>
      </AccordionItem>
    </ShelfBook>
  );
}

function BookshelfShowcase({
  books = DEFAULT_BOOKS,
  defaultOpenId = 'app-icon-book',
  className,
}: {
  books?: BookItem[];
  defaultOpenId?: string;
  className?: string;
}) {
  const bookMap = new Map(books.map((book) => [book.id, book]));

  return (
    <div className={cn('flex w-full justify-center-safe overflow-x-auto px-6 pt-24', className)}>
      <Accordion
        aria-label="Bookshelf"
        defaultValue={[defaultOpenId]}
        collapsible={false}
        className="px-8 pb-24 [--book-d:2.75rem] [--book-h:16rem] [--book-w:11rem]"
      >
        <ShelfRoot
          defaultValue={books.map((book) => book.id)}
          className="flex items-end gap-7 px-4"
        >
          {({ order }) =>
            order.map((id) => {
              const book = bookMap.get(id);
              return book ? <Book key={id} book={book} /> : null;
            })
          }
        </ShelfRoot>
      </Accordion>
    </div>
  );
}

export { BookshelfShowcase };
