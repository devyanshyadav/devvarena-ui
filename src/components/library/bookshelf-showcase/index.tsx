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
import { memo, type ReactNode, useMemo } from 'react';
import { cn } from '@/lib/utils';

export type BookItem = {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  /** Theme-token surface and ink classes shared by the cover, spine and top. */
  tone: string;
  /** Full-wrap cover artwork (spine on left, front cover on right). */
  coverImage?: string;
  artwork?: ReactNode;
};

export const DEFAULT_BOOKS: BookItem[] = [
  {
    id: 'the-quiet-harbor',
    title: 'The Quiet Harbor',
    author: 'Eleanor Marsh',
    tone: 'bg-secondary text-secondary-foreground',
    coverImage:
      'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661152/devvarena-ui/bookshelf/the-quiet-harbor.jpg',
  },
  {
    id: 'notes-from-a-long-walk',
    title: 'Notes from a Long Walk',
    author: 'James Reeves',
    tone: 'bg-chart-5 text-primary-foreground',
    coverImage:
      'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661148/devvarena-ui/bookshelf/notes-from-a-long-walk.jpg',
  },
  {
    id: 'orbital-drift',
    title: 'Orbital Drift',
    author: 'Elias Renn',
    tone: 'bg-primary text-primary-foreground',
    coverImage:
      'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661151/devvarena-ui/bookshelf/orbital-drift.jpg',
  },
  {
    id: 'form-and-light',
    title: 'Form & Light',
    author: 'Architecture, Space and Shadow',
    tone: 'bg-chart-5 text-primary-foreground',
    coverImage:
      'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661147/devvarena-ui/bookshelf/form-and-light.jpg',
  },
  {
    id: 'on-stillness',
    title: 'On Stillness',
    author: 'Elias Merritt',
    tone: 'bg-chart-2 text-primary-foreground',
    coverImage:
      'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661149/devvarena-ui/bookshelf/on-stillness.jpg',
  },
  {
    id: 'atlas-of-time',
    title: 'Atlas of Time',
    author: 'Elias Morrow',
    tone: 'bg-chart-1 text-primary-foreground',
    coverImage:
      'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661145/devvarena-ui/bookshelf/atlas-of-time.jpg',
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

const motion = 'duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';
const face = 'absolute backface-hidden';
const coverFinish =
  'bg-[linear-gradient(125deg,rgb(255_255_255/0.2)_0%,rgb(255_255_255/0.06)_28%,transparent_55%,rgb(255_255_255/0.05)_100%)]';
const spineFinish =
  'bg-[linear-gradient(90deg,rgb(255_255_255/0.08)_0%,rgb(255_255_255/0.2)_28%,transparent_65%,rgb(255_255_255/0.08)_100%)]';
const sideFace = cn(face, 'top-0 left-[calc((var(--book-w)-var(--book-d))/2)] h-full w-(--book-d)');

const Book = memo(function Book({ book }: { book: BookItem }) {
  return (
    <ShelfBook
      value={book.id}
      className={cn(
        // Each slot is its own 3D scene: books stack by z-index and can never cut through each other.
        'group/slot relative z-0 select-none perspective-[1400px] [contain:layout_style]',
        // Follows the hand without sinking through the shelf.
        '[--lift:clamp(-3.5rem,var(--drag-y,0px),0.5rem)] [translate:var(--drag-x,0px)_var(--lift)]',
        // On release it glides into the gap, staying on top until it lands.
        'transition-[translate,scale,rotate,z-index] duration-200 ease-out motion-reduce:transition-none',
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
                'absolute top-0 left-1/2 -ml-[calc(var(--book-w)/2)] block h-full w-(--book-w) will-change-transform transform-3d transition-transform',
                '[transform:rotateY(80deg)] group-data-dragging/slot:[transform:rotateY(40deg)] group-data-open/book:[transform:rotateY(22deg)]',
                motion,
              )}
            >
              {/* Front cover */}
              <span
                style={
                  book.coverImage
                    ? {
                        backgroundImage: `url(${book.coverImage})`,
                        backgroundSize: '122% 100%',
                        backgroundPosition: '100% 0%',
                      }
                    : undefined
                }
                className={cn(
                  face,
                  'inset-0 flex flex-col justify-between overflow-hidden rounded-s-none rounded-e-lg p-5 ps-6 text-start [transform:translateZ(calc(var(--book-d)/2))]',
                  'shadow-[inset_0_1px_1px_rgb(255_255_255/0.28),inset_2px_0_4px_rgb(255_255_255/0.14),inset_-1px_0_2px_rgb(255_255_255/0.12),inset_0_-1px_1px_rgb(255_255_255/0.08)]',
                  // Hardcover spine hinge groove (only for non-image fallback covers)
                  !book.coverImage &&
                    'before:pointer-events-none before:absolute before:inset-y-0 before:start-2 before:z-10 before:w-1 before:bg-linear-to-r before:from-black/14 before:via-white/10 before:to-transparent dark:before:from-black/30',
                  // Soft shrink-wrap sheen + subtle inner edge
                  'after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-white/10',
                  coverFinish.replace('bg-', 'after:bg-'),
                  !book.coverImage && book.tone,
                )}
              >
                {!book.coverImage && (
                  <>
                    <span className="flex items-center justify-between text-[10px] font-medium tracking-widest opacity-55">
                      <span>{book.subtitle ?? ''}</span>
                      <span className="h-px w-6 bg-current opacity-50" aria-hidden="true" />
                    </span>
                    {book.artwork ? (
                      <span className="flex flex-1 items-center justify-center">
                        {book.artwork}
                      </span>
                    ) : (
                      <span className="flex flex-1 items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="size-20 rounded-2xl border border-border/60 bg-background bg-[repeating-conic-gradient(var(--muted)_0%_25%,transparent_0%_50%)] bg-[length:16px_16px] shadow-inner"
                        />
                      </span>
                    )}
                    <span className="block text-[10px] tracking-wide opacity-65">
                      {book.author}
                    </span>
                  </>
                )}
              </span>
              {/* Spine */}
              <span
                style={
                  book.coverImage
                    ? {
                        backgroundImage: `url(${book.coverImage})`,
                        backgroundSize: '555% 100%',
                        backgroundPosition: '0% 0%',
                      }
                    : undefined
                }
                className={cn(
                  sideFace,
                  'flex items-center justify-center overflow-hidden rounded-s-[3px] rounded-e-none py-5 shadow-[inset_0_1px_1px_rgb(255_255_255/0.24),inset_0_-1px_1px_rgb(255_255_255/0.08)] [transform:rotateY(-90deg)_translateZ(calc(var(--book-w)/2))]',
                  !book.coverImage && spineFinish,
                  !book.coverImage && book.tone,
                  book.coverImage && 'after:pointer-events-none after:absolute after:inset-0',
                  book.coverImage && spineFinish.replace('bg-', 'after:bg-'),
                )}
              >
                {!book.coverImage && (
                  <span className="truncate text-xs font-medium tracking-wide [writing-mode:vertical-rl]">
                    {book.title}
                  </span>
                )}
              </span>
              {/* Pages */}
              <span
                className={cn(
                  sideFace,
                  'rounded-s-none rounded-e-lg bg-card bg-[repeating-linear-gradient(90deg,transparent_0_2px,var(--border)_2px_3px)] shadow-[inset_2px_0_6px_rgb(0_0_0/0.14)] [transform:rotateY(90deg)_translateZ(calc(var(--book-w)/2-3px))]',
                )}
              />
              {/* Top */}
              <span
                className={cn(
                  face,
                  'top-[calc(var(--book-d)/-2+1px)] left-px h-[calc(var(--book-d)-2px)] w-[calc(var(--book-w)-2px)] rounded-s-none rounded-e-lg bg-card bg-[repeating-linear-gradient(0deg,transparent_0_2px,var(--border)_2px_3px)] shadow-[inset_0_0_4px_rgb(0_0_0/0.12)] [transform:rotateX(90deg)]',
                )}
              />
            </span>
          </AccordionTrigger>
        </AccordionHeader>

        <AccordionPanel
          className={cn(
            'absolute top-full left-1/2 mt-5 w-(--book-w) -translate-x-1/2 text-center text-xs text-muted-foreground @md:mt-8',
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
});

function BookshelfShowcase({
  books = DEFAULT_BOOKS,
  defaultOpenId = 'form-and-light',
  className,
}: {
  books?: BookItem[];
  defaultOpenId?: string;
  className?: string;
}) {
  const bookMap = useMemo(() => new Map(books.map((book) => [book.id, book])), [books]);

  return (
    <div
      className={cn(
        '@container flex w-full justify-center-safe overflow-x-auto scroll-fade-x px-3 pt-14 @md:px-6 @md:pt-24',
        className,
      )}
    >
      <Accordion
        aria-label="Bookshelf"
        defaultValue={[defaultOpenId]}
        collapsible={false}
        className="px-2 pb-16 [--book-d:2rem] [--book-h:11.5rem] [--book-w:8rem] @md:px-8 @md:pb-24 @md:[--book-d:2.75rem] @md:[--book-h:16rem] @md:[--book-w:11rem]"
      >
        <ShelfRoot
          defaultValue={books.map((book) => book.id)}
          className="flex items-end gap-4 px-2 @md:gap-7 @md:px-4"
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
