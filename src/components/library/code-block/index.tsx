'use client';

import { cva } from 'class-variance-authority';
import {
  Component,
  type ComponentProps,
  type CSSProperties,
  createContext,
  lazy,
  memo,
  type ReactNode,
  Suspense,
  useContext,
  useEffect,
  useId,
  useState,
} from 'react';
import type { BundledLanguage } from 'shiki';
import { Button, type ButtonProps, buttonVariants } from '@/components/library/button';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/library/collapsible';
import { Separator } from '@/components/library/separator';
import {
  CaretDownIcon,
  CheckIcon,
  CloseCircleIcon,
  CopyIcon,
  FileCodeIcon,
  WarningIcon,
} from '@/components/library/soft-icons';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/library/tooltip';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  controlTextSizes,
  partClass,
  type StandardControlSize,
  slidingHighlight,
  surfaceFooterRadius,
  surfaceHeaderRadius,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';
import {
  type CodeBlockDecoration,
  type CodeBlockThemes,
  type CodeLine,
  defaultThemes,
  highlightCodeBlock,
  noDecorations,
  plainCodeLines,
  useCodeHighlight,
} from './highlighter';

const noHighlightedLines: readonly number[] = [];

const CodeBlockSizeContext = createContext<StandardControlSize>('md');

const codeBlockContentSizes = cva(
  'group/code-content m-0 max-h-96 min-w-0 overflow-auto overscroll-contain rounded-lg font-mono outline-none scroll-fade',
  {
    variants: {
      size: {
        xs: `${controlTextSizes.xs} py-2 leading-5`,
        sm: `${controlTextSizes.sm} py-3 leading-5`,
        md: `${controlTextSizes.md} py-4 leading-6`,
        lg: `${controlTextSizes.lg} py-5 leading-7`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

const codeBlockHeaderSizes = cva(
  `relative flex min-w-0 flex-wrap items-center gap-2 ${surfaceHeaderRadius} text-muted-foreground`,
  {
    variants: {
      size: {
        xs: `${controlTextSizes.xs} px-2.5 py-1.5`,
        sm: `${controlTextSizes.sm} px-3 py-1.5`,
        md: `${controlTextSizes.xs} px-3 py-2`,
        lg: `${controlTextSizes.sm} px-4 py-2.5`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

type CodeBlockProps = ComponentProps<'figure'> & {
  size?: StandardControlSize;
};

/** Composable surface. Compose headers, code and actions without a provider. */
function CodeBlock({ size = 'md', className, ...props }: CodeBlockProps) {
  return (
    <CodeBlockSizeContext value={size}>
      <figure
        {...props}
        data-slot="code-block"
        data-size={size}
        className={cn(
          'group/code-block relative isolate m-0 w-full min-w-0 overflow-hidden rounded-lg border border-border bg-card p-1 text-card-foreground shadow-sm',
          className,
        )}
      />
    </CodeBlockSizeContext>
  );
}

function CodeBlockHeader({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'figcaption'> & { separator?: boolean }) {
  const size = useContext(CodeBlockSizeContext);
  return (
    <figcaption
      {...props}
      data-slot="code-block-header"
      data-size={size}
      className={cn(codeBlockHeaderSizes({ size }), className)}
    >
      {children}
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
    </figcaption>
  );
}

function CodeBlockTitle({ className, children, ...props }: ComponentProps<'span'>) {
  return (
    <span
      {...props}
      data-slot="code-block-title"
      className={cn(
        'flex min-w-0 flex-1 items-center gap-2 font-medium text-foreground [&>svg]:size-4 [&>svg]:shrink-0',
        className,
      )}
    >
      <FileCodeIcon aria-hidden="true" className="text-muted-foreground" />
      <span className="truncate">{children}</span>
    </span>
  );
}

function CodeBlockFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { separator?: boolean }) {
  const size = useContext(CodeBlockSizeContext);
  return (
    <div
      {...props}
      data-slot="code-block-footer"
      data-size={size}
      className={cn(
        `relative flex flex-wrap items-center justify-between gap-2 ${surfaceFooterRadius} px-3 py-2 text-xs text-muted-foreground`,
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      {children}
    </div>
  );
}

type CodeBlockDisclosureProps = Omit<ComponentProps<typeof Collapsible>, 'size'> & {
  summary?: ReactNode;
};

function CodeBlockDisclosure({
  summary = 'Show code',
  className,
  children,
  ...props
}: CodeBlockDisclosureProps) {
  const size = useContext(CodeBlockSizeContext);
  return (
    <Collapsible
      {...props}
      size={size}
      data-slot="code-block-disclosure"
      className={cn('group/code-disclosure', className)}
    >
      <CollapsibleTrigger className="text-xs text-muted-foreground">{summary}</CollapsibleTrigger>
      <CollapsiblePanel className="p-0">{children}</CollapsiblePanel>
    </Collapsible>
  );
}

// A failed animation chunk must not take down the surrounding documentation page.
class CodeAnimationBoundary extends Component<
  { children: ReactNode; code: string },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <pre className="m-0 px-3 font-[inherit]">
        <code>{this.props.code}</code>
      </pre>
    ) : (
      this.props.children
    );
  }
}

// The animation runtime and its stylesheet are loaded only by opted-in displays.
const AnimatedCode = lazy(() => import('./animated-code'));

/** Hover geometry updates CSS variables, never React state. */
function CodeBlockLines({ children, wrap }: { children: ReactNode; wrap: boolean }) {
  const { containerRef, highlightStyle } = useSlidingHighlight({ itemSelector: '[data-line]' });
  return (
    <div
      ref={containerRef}
      className={cn('relative isolate', wrap ? 'w-full' : 'min-w-full w-fit')}
    >
      <span
        aria-hidden="true"
        style={highlightStyle}
        className={cn(slidingHighlight, 'rounded-none [clip-path:none]')}
      />
      {children}
    </div>
  );
}

function CodeTokenView({
  token,
  showWhitespace,
}: {
  token: CodeLine['tokens'][number];
  showWhitespace: boolean;
}) {
  return (
    <span
      style={token.htmlStyle}
      className={cn(
        'text-(--shiki-light) dark:text-(--shiki-dark)',
        token.emphasized && 'rounded-none border-0 bg-primary/15 ring-0 shadow-none',
      )}
    >
      {showWhitespace
        ? Array.from(token.content.matchAll(/[ \t]|[^ \t]+/g), (match) => (
            <span
              key={match.index}
              className={cn(
                (match[0] === ' ' || match[0] === '\t') &&
                  'relative after:pointer-events-none after:absolute after:inset-0 after:text-center after:text-muted-foreground/40 after:content-[attr(data-space)]',
              )}
              data-space={match[0] === ' ' ? '·' : match[0] === '\t' ? '→' : undefined}
            >
              {match[0]}
            </span>
          ))
        : token.content}
    </span>
  );
}

function CodeLineView({
  line,
  number,
  lineNumbers,
  highlighted,
  dimmed,
  showMarkers,
  indentGuides,
  showWhitespace,
}: {
  line: CodeLine;
  number: number;
  lineNumbers: boolean;
  highlighted: boolean;
  dimmed: boolean;
  showMarkers: boolean;
  indentGuides: boolean;
  showWhitespace: boolean;
}) {
  const leading = indentGuides
    ? (line.tokens
        .map((token) => token.content)
        .join('')
        .match(/^[ \t]*/)?.[0] ?? '')
    : '';
  // Tabs advance to the next two-column stop, including mixed spaces and tabs.
  const indentWidth = Array.from(leading).reduce(
    (column, char) => column + (char === '\t' ? 2 - (column % 2) : 1),
    0,
  );
  return (
    <span
      data-line={number}
      data-change={line.change}
      data-highlighted={highlighted || undefined}
      data-focused={line.focused || undefined}
      data-level={line.level}
      className={cn(
        'flex min-h-6 rounded-none border-0 px-3 ring-0 shadow-none transition-[filter,opacity] duration-200 motion-reduce:transition-none',
        dimmed &&
          'opacity-50 blur-[1px] hover:opacity-100 hover:blur-none group-focus-within/code-content:opacity-100 group-focus-within/code-content:blur-none motion-reduce:blur-none',
        line.change === 'added' &&
          'bg-[color-mix(in_oklab,var(--status-success,var(--color-green-500))_12%,transparent)]',
        line.change === 'removed' && 'bg-destructive/10',
        !line.level && highlighted && 'bg-primary/8',
        line.level === 'warning' &&
          'bg-[color-mix(in_oklab,var(--status-warning,var(--color-yellow-500))_12%,transparent)]',
        line.level === 'error' && 'bg-destructive/10',
        line.level === 'info' && 'bg-primary/10',
      )}
    >
      {lineNumbers && (
        <span
          aria-hidden="true"
          className="me-4 w-[var(--code-gutter)] shrink-0 select-none text-end tabular-nums text-muted-foreground/60"
        >
          {number}
        </span>
      )}
      {showMarkers && (
        <span
          aria-hidden="true"
          title={line.level}
          className={cn(
            'me-3 flex w-4 shrink-0 select-none items-center justify-center',
            line.level === 'error'
              ? 'text-destructive'
              : line.level === 'warning'
                ? 'text-[var(--status-warning,var(--color-yellow-700))] dark:text-[var(--status-warning,var(--color-yellow-300))]'
                : line.level === 'info'
                  ? 'text-primary'
                  : 'text-muted-foreground',
          )}
        >
          {line.level === 'error' ? (
            <CloseCircleIcon className="size-3.5" />
          ) : line.level === 'warning' ? (
            <WarningIcon className="size-3.5" />
          ) : line.level === 'info' ? (
            'i'
          ) : line.change === 'added' ? (
            '+'
          ) : line.change === 'removed' ? (
            '−'
          ) : null}
        </span>
      )}
      {(line.level || line.change !== 'unchanged') && (
        <span className="sr-only select-none">
          {line.level ? `${line.level}: ` : line.change === 'added' ? 'Added: ' : 'Removed: '}
        </span>
      )}
      <span className="relative isolate min-w-0 flex-1">
        {indentGuides && indentWidth >= 2 && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-0 -z-10 bg-[repeating-linear-gradient(to_right,var(--border)_0_1px,transparent_1px_2ch)]"
            style={{ width: `${indentWidth}ch` }}
          />
        )}
        {line.tokens.map((token) => (
          <CodeTokenView key={token.offset} token={token} showWhitespace={showWhitespace} />
        ))}
        {'\n'}
      </span>
    </span>
  );
}

function CodeBlockPreview({
  children,
  lines,
  total,
}: {
  children: ReactNode;
  lines: number;
  total: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const collapsible = total > lines;
  const clipped = collapsible && !expanded;
  return (
    <div>
      <div
        id={id}
        className={cn(
          'overflow-y-clip [interpolate-size:allow-keywords] transition-[height] duration-300 ease-out motion-reduce:transition-none',
          clipped && '[mask-image:linear-gradient(to_bottom,black_calc(100%_-_1.5lh),transparent)]',
        )}
        style={{ height: clipped ? `${lines}lh` : 'auto' }}
      >
        {children}
      </div>
      {collapsible && (
        <div className="flex justify-center pt-2 font-sans whitespace-normal">
          <Button
            variant="ghost"
            size="sm"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded((value) => !value)}
            className="text-muted-foreground"
          >
            <CaretDownIcon
              aria-hidden="true"
              className={cn(
                'size-3.5 transition-transform duration-150 motion-reduce:transition-none',
                expanded && 'rotate-180',
              )}
            />
            {expanded ? 'Show less' : 'Show more'}
          </Button>
        </div>
      )}
    </div>
  );
}

type CodeBlockContentProps = Omit<ComponentProps<'section'>, 'children'> & {
  code: string;
  language?: BundledLanguage | 'text';
  /** Syntax palettes follow the consumer's light/dark mode. */
  themes?: CodeBlockThemes;
  lineNumbers?: boolean;
  startLine?: number;
  /** Displayed line numbers, including startLine's offset. */
  highlightedLines?: readonly number[];
  wrap?: boolean;
  /** Initially show this many visual lines with a fading edge and expansion control. */
  collapsedLines?: number;
  /** Animate source changes in unwrapped, unannotated snippets. */
  animate?: boolean;
  /** Decorative two-space nesting guides. */
  indentGuides?: boolean;
  /** Show space and tab markers without changing selected/copied source. */
  showWhitespace?: boolean;
  /** Zero-based Shiki character ranges, independent of displayed line numbers. */
  decorations?: readonly CodeBlockDecoration[];
};

/** Read-only source: highlighting is lazy and shared across matching instances. */
const CodeBlockContent = memo(function CodeBlockContent({
  code,
  language = 'text',
  themes = defaultThemes,
  lineNumbers = true,
  startLine = 1,
  highlightedLines = noHighlightedLines,
  wrap = false,
  collapsedLines,
  animate = false,
  indentGuides = false,
  showWhitespace = false,
  decorations = noDecorations,
  className,
  style,
  ...props
}: CodeBlockContentProps) {
  const size = useContext(CodeBlockSizeContext);
  const canAnimate =
    animate &&
    !wrap &&
    !indentGuides &&
    !showWhitespace &&
    decorations.length === 0 &&
    highlightedLines.length === 0 &&
    startLine === 1 &&
    !/\[!code\s/.test(code);
  const result = useCodeHighlight(code, language, decorations, canAnimate, themes);
  const lines = result?.lines ?? plainCodeLines(code);
  const highlighted = highlightedLines.length ? new Set(highlightedLines) : null;
  const hasFocus = !canAnimate && lines.some((line) => line.focused);
  const showMarkers =
    !canAnimate && lines.some((line) => line.level || line.change !== 'unchanged');
  const firstLine = Number.isFinite(startLine) ? Math.max(1, Math.trunc(startLine)) : 1;
  const previewLines =
    collapsedLines !== undefined && Number.isFinite(collapsedLines) && collapsedLines >= 1
      ? Math.floor(collapsedLines)
      : null;
  const content = canAnimate ? (
    <CodeAnimationBoundary code={code}>
      <Suspense
        fallback={
          <pre className="m-0 px-3 font-[inherit]">
            <code>{code}</code>
          </pre>
        }
      >
        <AnimatedCode result={result} code={code} lineNumbers={lineNumbers} />
      </Suspense>
    </CodeAnimationBoundary>
  ) : (
    <CodeBlockLines wrap={wrap}>
      <pre className="m-0 font-[inherit] whitespace-[inherit]">
        <code className={cn('block', wrap ? 'w-full' : 'min-w-full w-fit')}>
          {lines.map((line, index) => {
            const number = firstLine + index;
            return (
              <CodeLineView
                key={number}
                line={line}
                number={number}
                lineNumbers={lineNumbers}
                highlighted={Boolean(line.highlighted || highlighted?.has(number))}
                dimmed={hasFocus && !line.focused}
                showMarkers={showMarkers}
                indentGuides={indentGuides}
                showWhitespace={showWhitespace}
              />
            );
          })}
        </code>
      </pre>
    </CodeBlockLines>
  );
  return (
    <section
      {...props}
      data-slot="code-block-content"
      data-size={size}
      dir={props.dir ?? 'ltr'}
      tabIndex={props.tabIndex ?? 0}
      aria-label={props['aria-label'] ?? `${language} code`}
      style={
        {
          tabSize: 2,
          '--code-gutter': lineNumbers
            ? `${String(firstLine + lines.length - 1).length}ch`
            : undefined,
          ...style,
        } as CSSProperties
      }
      className={cn(
        codeBlockContentSizes({ size }),
        wrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre',
        previewLines !== null && 'max-h-none',
        className,
      )}
    >
      {previewLines === null ? (
        content
      ) : (
        <CodeBlockPreview lines={previewLines} total={lines.length}>
          {content}
        </CodeBlockPreview>
      )}
    </section>
  );
});

type CodeBlockCopyButtonProps = Omit<ComponentProps<typeof TooltipTrigger>, 'children'> &
  Pick<ButtonProps, 'variant' | 'size'> & {
    code: string;
    children?: ReactNode;
  };

/** Copy raw source, never line numbers or highlighted markup. */
function CodeBlockCopyButton({
  code,
  onClick,
  children,
  variant = 'ghost',
  size = 'icon-xs',
  className,
  'aria-label': label = 'Copy code',
  ...props
}: CodeBlockCopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'copied' | 'error'>('idle');
  const feedback = status === 'copied' || status === 'error' ? status : null;
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setStatus('idle'), 1800);
    return () => clearTimeout(timer);
  }, [feedback]);

  return (
    <Tooltip open={feedback ? true : undefined}>
      <TooltipTrigger
        {...props}
        type="button"
        aria-label={label}
        aria-busy={status === 'pending' || props['aria-busy']}
        disabled={props.disabled || status === 'pending'}
        data-pending={status === 'pending' || undefined}
        data-size={size}
        data-variant={variant}
        className={partClass(buttonVariants({ variant, size }), className)}
        onClick={async (event) => {
          onClick?.(event);
          if (event.defaultPrevented || status === 'pending') return;
          setStatus('pending');
          try {
            await navigator.clipboard.writeText(code);
            setStatus('copied');
          } catch {
            setStatus('error');
          }
        }}
      >
        {children ??
          (feedback === 'copied' ? (
            <CheckIcon aria-hidden="true" />
          ) : (
            <CopyIcon aria-hidden="true" />
          ))}
      </TooltipTrigger>
      <TooltipContent side="top">
        {feedback === 'copied' ? 'Copied' : feedback === 'error' ? 'Copy failed' : 'Copy code'}
      </TooltipContent>
    </Tooltip>
  );
}

export type {
  CodeBlockContentProps,
  CodeBlockCopyButtonProps,
  CodeBlockDecoration,
  CodeBlockDisclosureProps,
  CodeBlockProps,
  CodeBlockThemes,
};
export {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockDisclosure,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
  highlightCodeBlock,
};
