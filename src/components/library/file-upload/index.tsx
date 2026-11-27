'use client';

import {
  formatFileSize,
  relativePath,
  FileInput as SDKFileInput,
  FileInputDropzone as SDKFileInputDropzone,
  FileInputItem as SDKFileInputItem,
  FileInputItemRemove as SDKFileInputItemRemove,
  FileInputList as SDKFileInputList,
  FileInputTrigger as SDKFileInputTrigger,
} from '@ui-sdk/react/file-input';
import { cva } from 'class-variance-authority';
import {
  Box,
  CloudUpload,
  Database,
  File,
  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileTerminal,
  FileText,
  FileType as FileTypeIcon,
  FileVideo,
  Palette,
  Presentation,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  type ComponentProps,
  createContext,
  type MouseEvent,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
} from 'react';
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/library/alert';
import { Badge } from '@/components/library/badge';
import { Button, buttonVariants } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import {
  concentricRadius,
  controlTextSizes,
  focusRing,
  partClass,
  type StandardControlSize,
  slidingHighlight,
  surfaceBodyPadding,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';
import {
  defaultLabels,
  EMPTY_FILES,
  type FileType,
  type FileUploadFile,
  type FileUploadRejection,
  getFileType,
  rejectionReasons,
  uploadBadgeStatus,
} from './file-types';

const fileInputVariants = cva('relative grid w-full min-w-0', {
  variants: {
    variant: {
      plain: '',
      card: cn(
        'rounded-lg border border-border bg-card text-card-foreground shadow-sm',
        surfacePadding,
      ),
    },
    size: {
      xs: `${controlTextSizes.xs} gap-2 [--surface-padding:1.3rem]`,
      sm: `${controlTextSizes.sm} gap-2.5 [--surface-padding:1.35rem]`,
      md: `${controlTextSizes.md} gap-3 [--surface-padding:1.5rem]`,
      lg: `${controlTextSizes.lg} gap-4 [--surface-padding:1.75rem]`,
    } satisfies Record<StandardControlSize, string>,
  },
  defaultVariants: { variant: 'plain', size: 'md' },
});

type FileInputProps = ComponentProps<typeof SDKFileInput> & {
  variant?: 'plain' | 'card';
  size?: StandardControlSize;
};

function FileInput({ className, variant = 'plain', size = 'md', ...props }: FileInputProps) {
  return (
    <SDKFileInput
      {...props}
      data-variant={variant}
      data-size={size}
      className={partClass(fileInputVariants({ variant, size }), className)}
    />
  );
}

function FileInputDropzone({ className, ...props }: ComponentProps<typeof SDKFileInputDropzone>) {
  return (
    <SDKFileInputDropzone
      {...props}
      className={partClass(
        'grid min-w-0 gap-3 rounded-lg border border-dashed border-border bg-muted/30 p-1 transition-colors data-drag-accept:border-primary data-drag-accept:bg-primary/10 data-drag-reject:border-destructive data-drag-reject:bg-destructive/10 data-disabled:opacity-50 motion-reduce:transition-none',
        className,
      )}
    />
  );
}

type FileInputTriggerProps = ComponentProps<typeof SDKFileInputTrigger> & {
  variant?: 'button' | 'dropzone';
};

function FileInputTrigger({
  className,
  variant = 'button',
  children,
  ...props
}: FileInputTriggerProps) {
  return (
    <SDKFileInputTrigger
      {...props}
      className={partClass(
        variant === 'dropzone'
          ? cn(
              `grid w-full cursor-pointer justify-items-center gap-2 ${concentricRadius} px-4 py-6 text-center hover:bg-muted/60 focus-visible:ring-inset`,
              focusRing,
            )
          : buttonVariants({ variant: 'outline' }),
        className,
      )}
    >
      {children ??
        (variant === 'dropzone' ? (
          <>
            <CloudUpload aria-hidden="true" className="size-7 text-muted-foreground" />
            <span className="font-medium">Drop files here or browse</span>
          </>
        ) : (
          'Browse files'
        ))}
    </SDKFileInputTrigger>
  );
}

function FileInputList({
  className,
  slidingHighlight: animatedHighlight = true,
  children,
  ...props
}: ComponentProps<typeof SDKFileInputList> & { slidingHighlight?: boolean }) {
  const { containerRef, highlightStyle } = useSlidingHighlight({
    itemSelector: '[data-slot="file-input-item"]:not([data-disabled])',
    disabled: !animatedHighlight,
  });

  return (
    <div
      ref={containerRef}
      data-sliding-highlight={animatedHighlight || undefined}
      className="group/file-input-list relative isolate min-w-0 has-[[data-slot=file-input-list]:empty]:hidden"
    >
      {animatedHighlight && (
        <span aria-hidden="true" style={highlightStyle} className={slidingHighlight} />
      )}
      <SDKFileInputList
        {...props}
        className={partClass('grid min-w-0 gap-1 empty:hidden', className)}
      >
        {children}
      </SDKFileInputList>
    </div>
  );
}

function FileInputItem({ className, children, ...props }: ComponentProps<typeof SDKFileInputItem>) {
  return (
    <SDKFileInputItem
      {...props}
      className={partClass(
        `relative flex min-w-0 items-center gap-3 ${concentricRadius} border border-transparent px-2 py-1.5 outline-none group-not-data-sliding-highlight/file-input-list:hover:bg-muted/60 group-not-data-sliding-highlight/file-input-list:focus-visible:bg-muted/60 data-disabled:opacity-50`,
        className,
      )}
    >
      {children ??
        (({ file }) => (
          <>
            <span
              className="inline-grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground"
              aria-hidden="true"
            >
              <FileText className="size-4" />
            </span>
            <span className="grid min-w-0 flex-1 gap-0.5">
              <span className="truncate font-medium">{relativePath(file)}</span>
              <span className="text-xs text-muted-foreground">{formatFileSize(file.size)}</span>
            </span>
            <FileInputItemRemove />
          </>
        ))}
    </SDKFileInputItem>
  );
}

function FileInputItemRemove({
  className,
  children = <X aria-hidden="true" />,
  ...props
}: ComponentProps<typeof SDKFileInputItemRemove>) {
  return (
    <SDKFileInputItemRemove
      {...props}
      className={partClass(buttonVariants({ variant: 'ghost', size: 'icon-xs' }), className)}
    >
      {children}
    </SDKFileInputItemRemove>
  );
}

type FileUploadProps = Omit<
  FileInputProps,
  'value' | 'defaultValue' | 'onValueChange' | 'onReject'
> & {
  files?: readonly FileUploadFile[];
  onFilesAdded: (files: File[]) => void;
  onFilesRejected?: (rejections: FileUploadRejection[]) => void;
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
  accept?: string;
  maxSize?: number;
  maxFiles?: number;
  multiple?: boolean;
  disabled?: boolean;
  labels?: Partial<typeof defaultLabels>;
};

type UploadContextValue = {
  files: readonly FileUploadFile[];
  accept?: FileInputProps['accept'];
  byteLimit: number;
  limit: number;
  multiple: boolean;
  disabled: boolean;
  unavailable: boolean;
  text: typeof defaultLabels;
  errors: string[];
  showError: boolean;
  dismissError: () => void;
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
};

const UploadContext = createContext<UploadContextValue | null>(null);
const ItemContext = createContext<{
  file: FileUploadFile;
  remove: (event: MouseEvent<HTMLElement>) => void;
} | null>(null);

function useUpload() {
  const context = useContext(UploadContext);
  if (!context) throw new Error('File Upload parts must be inside FileUpload.');
  return context;
}
function useUploadItem() {
  const context = useContext(ItemContext);
  if (!context) throw new Error('File Upload item parts must be inside FileUploadItem.');
  return context;
}

function FileUpload({
  files = EMPTY_FILES,
  onFilesAdded,
  onFilesRejected,
  onRemove,
  onRetry,
  accept,
  maxSize = 20 * 1024 * 1024,
  maxFiles = 10,
  multiple = true,
  disabled = false,
  labels,
  validate,
  variant = 'card',
  children,
  ...props
}: FileUploadProps) {
  const [errors, setErrors] = useState<string[]>([]);
  const errorId = useId();
  const text = useMemo(() => ({ ...defaultLabels, ...labels }), [labels]);
  const selected = files.flatMap(({ source }) => (source ? [source] : []));
  const limit = Math.min(maxFiles, multiple ? maxFiles : 1);
  const unavailable = disabled || files.length >= limit;

  const contextValue = useMemo(
    () => ({
      files,
      accept,
      byteLimit: maxSize,
      limit,
      multiple,
      disabled,
      unavailable,
      text,
      errors,
      showError: errors.length > 0,
      dismissError: () => setErrors([]),
      onRemove,
      onRetry,
    }),
    [
      files,
      accept,
      maxSize,
      limit,
      multiple,
      disabled,
      unavailable,
      text,
      errors,
      onRemove,
      onRetry,
    ],
  );

  return (
    <UploadContext value={contextValue}>
      <FileInput
        {...props}
        variant={variant}
        className={partClass('block max-w-lg', props.className)}
        accept={accept}
        maxSize={maxSize}
        maxFiles={Math.max(0, limit - files.length + selected.length)}
        multiple={multiple}
        disabled={unavailable}
        value={selected}
        validate={(file) =>
          files.some((existing) => existing.name === file.name && existing.size === file.size)
            ? 'duplicate'
            : validate?.(file)
        }
        onValueChange={(_, details) => {
          setErrors([]);
          if (details.added.length) onFilesAdded(details.added);
        }}
        onReject={(rejected) => {
          const rejections = rejected.flatMap(({ file, reasons }) =>
            reasons.flatMap((reason) => {
              const mapped = rejectionReasons[reason];
              return mapped ? [{ file, reason: mapped }] : [];
            }),
          );
          const messages = rejected.flatMap(({ reasons }) =>
            reasons.map((reason) => {
              const mapped = rejectionReasons[reason];
              return mapped ? text[`${mapped}Error`] : reason;
            }),
          );
          setErrors([...new Set(messages)]);
          if (rejections.length) onFilesRejected?.(rejections);
        }}
        render={props.render ?? <section />}
      >
        {(state) => (
          <>
            {typeof children === 'function' ? children(state) : children}
            <div id={errorId} role="alert" aria-atomic="true" className="sr-only">
              {errors.join(' ')}
            </div>
          </>
        )}
      </FileInput>
    </UploadContext>
  );
}

function FileUploadDropzone({ className, ...props }: ComponentProps<typeof SDKFileInputDropzone>) {
  return (
    <SDKFileInputDropzone
      {...props}
      className={partClass(
        'group/upload relative rounded-lg border-2 ring-3 ring-background/50 border-dashed bg-muted/50 bg-linear-to-br from-background/60 via-card/30 to-muted/40 outline-none transition-[background-color,border-color,box-shadow] duration-200 data-drag-accept:border-primary data-drag-accept:bg-accent data-drag-reject:border-destructive motion-reduce:transition-none',
        className,
      )}
    />
  );
}

function FileUploadTrigger({ className, ...props }: ComponentProps<typeof SDKFileInputTrigger>) {
  const { errors } = useUpload();
  return (
    <SDKFileInputTrigger
      {...props}
      aria-invalid={props['aria-invalid'] ?? (errors.length > 0 || undefined)}
      className={partClass(
        'flex w-full min-h-48 flex-col items-center justify-center gap-4 rounded-[max(0px,calc(var(--radius-lg,0.5rem)-2px))] px-4 py-6 text-center outline-none md:min-h-52 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-60',
        className,
      )}
    />
  );
}

function FileUploadBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="file-upload-body"
      className={cn(surfaceRegionInset, surfaceBodyPadding, 'min-w-0', className)}
    />
  );
}

function FileUploadFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'footer'> & { separator?: boolean }) {
  return (
    <footer
      {...props}
      data-slot="file-upload-footer"
      className={cn(
        surfaceRegionInset,
        surfaceFooterRadius,
        'relative text-xs text-muted-foreground empty:hidden',
        className,
      )}
    >
      {separator && children != null ? (
        <Separator className="absolute inset-x-0 top-0 w-auto" />
      ) : null}
      {children}
    </footer>
  );
}

function FileUploadHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { separator?: boolean }) {
  return (
    <div
      {...props}
      data-slot="file-upload-header"
      className={cn(
        'relative [&.sticky]:top-0 flex items-start gap-2',
        surfaceHeaderRadius,
        surfaceRegionInset,
        className,
      )}
    >
      {children}
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
    </div>
  );
}
function FileUploadIcon({ className, children, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="file-upload-icon"
      className={cn(
        'inline-flex size-5 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-full',
        className,
      )}
    >
      {children ?? <CloudUpload />}
    </span>
  );
}
function FileUploadTitle({
  as: Heading = 'h3',
  className,
  ...props
}: ComponentProps<'h3'> & { as?: 'h2' | 'h3' | 'h4' }) {
  return (
    <Heading
      {...props}
      data-slot="file-upload-title"
      className={cn(
        'm-0 flex items-center gap-2.5 text-xl font-semibold tracking-tight',
        className,
      )}
    />
  );
}
function FileUploadDescription({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="file-upload-description"
      className={cn('mt-1 text-sm leading-relaxed text-muted-foreground', className)}
    />
  );
}
function FileUploadClose({ className, children, ...props }: ComponentProps<typeof Button>) {
  const { text } = useUpload();
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      aria-label={text.close}
      {...props}
      data-slot="file-upload-close"
      className={cn(
        'absolute end-2.5 top-2.5 z-10 text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      {children ?? <X aria-hidden="true" />}
    </Button>
  );
}

function FileUploadGraphic({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="file-upload-illustration"
      className={cn(
        'relative flex h-36 w-52 max-w-full items-center justify-center [&>svg]:h-full [&>svg]:w-full transition-transform duration-200 motion-reduce:transition-none',
        'motion-safe:group-data-dragging/upload:-translate-y-1',
        className,
      )}
    />
  );
}
function FileUploadPrompt({ className, children, ...props }: ComponentProps<'span'>) {
  const { unavailable, text } = useUpload();
  return (
    <span
      {...props}
      data-slot="file-upload-prompt"
      className={cn('flex flex-col gap-1', className)}
    >
      {children ?? (
        <>
          <span className="text-sm font-medium">
            {unavailable ? (
              text.disabled
            ) : (
              <>
                <span className="group-data-dragging/upload:hidden">{text.drop}</span>
                <span className="hidden group-data-dragging/upload:inline">{text.drag}</span>
              </>
            )}
          </span>
          <span
            className={cn(
              'inline-block self-center text-sm text-muted-foreground underline decoration-border underline-offset-4',
              !unavailable &&
                'motion-safe:group-hover/upload:shimmer motion-safe:group-hover/upload:shimmer-once motion-safe:group-hover/upload:shimmer-duration-1000 motion-safe:group-focus-within/upload:shimmer motion-safe:group-focus-within/upload:shimmer-once motion-safe:group-focus-within/upload:shimmer-duration-1000',
            )}
          >
            {text.browse}
          </span>
        </>
      )}
    </span>
  );
}
function FileUploadError({ className, children, ...props }: ComponentProps<'div'>) {
  const { errors, showError, dismissError } = useUpload();
  const errorSummary = errors.join(' ');
  if (!children && (!showError || !errorSummary)) return null;
  return (
    <div {...props} className={className}>
      {children ??
        (showError && errorSummary ? (
          <Alert
            tone="warning"
            variant="soft"
            size="sm"
            duration={4000}
            onOpenChange={(open) => {
              if (!open) dismissError();
            }}
            role="presentation"
          >
            <AlertIcon />
            <AlertContent>
              <AlertTitle>{errorSummary}</AlertTitle>
            </AlertContent>
          </Alert>
        ) : null)}
    </div>
  );
}
function FileUploadHint({ className, children, ...props }: ComponentProps<'p'>) {
  const { accept, byteLimit, files, limit, multiple } = useUpload();
  return (
    <p
      {...props}
      data-slot="file-upload-hint"
      className={cn(
        'mb-0 mt-1 break-words text-xs leading-relaxed text-muted-foreground',
        className,
      )}
    >
      {children ?? (
        <>
          {accept || 'All file types'} · {formatFileSize(byteLimit)} / file · {files.length}/
          {multiple ? limit : Math.min(limit, 1)}
        </>
      )}
    </p>
  );
}

function FileUploadList({ className, ...props }: ComponentProps<'ul'>) {
  const { disabled, files } = useUpload();
  const { containerRef, highlightStyle } = useSlidingHighlight({ disabled });
  return (
    <div
      ref={containerRef}
      className={cn(
        'relative isolate -mx-3 transition-[margin-top] duration-200 motion-reduce:transition-none',
        files.length ? 'mt-6' : 'mt-0',
      )}
    >
      <span
        aria-hidden="true"
        data-slot="file-upload-row-highlight"
        style={highlightStyle}
        className={slidingHighlight}
      />
      <ul
        {...props}
        data-slot="file-upload-list"
        className={cn('m-0 flex list-none flex-col p-0', className)}
      />
    </div>
  );
}

function FileUploadItem({
  file,
  className,
  children,
  onAnimationEnd,
  ...props
}: ComponentProps<'li'> & { file: FileUploadFile }) {
  const { onRemove } = useUpload();
  const remove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (!onRemove) return;
      if (file.status === 'uploading') {
        onRemove(file.id);
        return;
      }
      const li = event.currentTarget.closest<HTMLElement>('[data-slot="file-upload-item"]');
      if (li?.hasAttribute('data-exiting')) return;
      if (!li || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onRemove(file.id);
        return;
      }
      li.setAttribute('data-exiting', '');
      li.removeAttribute('data-highlight-item');
      li.inert = true;
      li.dispatchEvent(new PointerEvent('pointerout', { bubbles: true }));
    },
    [file.id, file.status, onRemove],
  );
  const itemValue = useMemo(() => ({ file, remove }), [file, remove]);
  return (
    <ItemContext value={itemValue}>
      <li
        {...props}
        data-slot="file-upload-item"
        data-highlight-item=""
        onAnimationEnd={(event) => {
          onAnimationEnd?.(event);
          if (
            event.target instanceof HTMLElement &&
            event.target.dataset.slot === 'file-upload-item-body' &&
            event.target.parentElement?.parentElement === event.currentTarget &&
            event.currentTarget.hasAttribute('data-exiting')
          )
            onRemove?.(file.id);
        }}
        className={cn(
          'group/row grid min-w-0 grid-rows-[1fr] duration-300 ease-out data-exiting:transition-[grid-template-rows] data-exiting:grid-rows-[0fr] motion-reduce:transition-none',
          className,
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            data-slot="file-upload-item-body"
            className={`flex min-w-0 items-start gap-3 ${concentricRadius} p-3 opacity-100 blur-none transition-[opacity,filter] duration-300 ease-out starting:opacity-0 motion-safe:starting:blur-[6px] group-data-exiting/row:animate-out group-data-exiting/row:fade-out-0 group-data-exiting/row:blur-out-[6px] group-data-exiting/row:duration-300 group-data-exiting/row:fill-mode-both motion-reduce:group-data-exiting/row:duration-[1ms] motion-reduce:group-data-exiting/row:[--tw-exit-blur:0px] motion-reduce:transition-none motion-reduce:blur-none`}
          >
            {children}
          </div>
        </div>
      </li>
    </ItemContext>
  );
}
const fileTypeIcons = {
  file: File,
  image: FileImage,
  video: FileVideo,
  audio: FileAudio,
  pdf: FileText,
  document: FileText,
  text: FileText,
  spreadsheet: FileSpreadsheet,
  presentation: Presentation,
  archive: FileArchive,
  code: FileCode,
  design: Palette,
  font: FileTypeIcon,
  model: Box,
  database: Database,
  executable: FileTerminal,
} satisfies Record<FileType, typeof File>;

function FileUploadItemPreview({ className, children, ...props }: ComponentProps<'span'>) {
  const { file } = useUploadItem();
  const Icon = fileTypeIcons[getFileType(file.name, file.type)];
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="file-upload-item-preview"
      className={cn(
        'flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/30 text-muted-foreground [&>svg]:size-5',
        className,
      )}
    >
      {children ?? file.icon ?? <Icon />}
    </span>
  );
}
function FileUploadItemContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="file-upload-item-content"
      className={cn('min-w-0 flex-1', className)}
    />
  );
}
function FileUploadItemName({ className, children, ...props }: ComponentProps<'div'>) {
  const { file } = useUploadItem();
  return (
    <div
      {...props}
      data-slot="file-upload-item-name"
      className={cn('break-words text-sm font-medium leading-snug', className)}
    >
      {children ?? file.name}
    </div>
  );
}
function FileUploadItemSize({ className, children, ...props }: ComponentProps<'span'>) {
  const { file } = useUploadItem();
  return (
    <span {...props} data-slot="file-upload-item-size" className={className}>
      {children ?? formatFileSize(file.size)}
    </span>
  );
}
function FileUploadItemStatus({ children, ...props }: ComponentProps<typeof Badge>) {
  const { file } = useUploadItem();
  const { text } = useUpload();
  return (
    <Badge
      status={uploadBadgeStatus[file.status]}
      size="sm"
      animated={file.status === 'uploading'}
      {...props}
    >
      {children ?? (file.status === 'error' ? file.error || text.error : text[file.status])}
    </Badge>
  );
}
function FileUploadItemActions({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="file-upload-item-actions"
      className={cn('flex shrink-0 items-center gap-1', className)}
    />
  );
}
function FileUploadRemove({
  className,
  children,
  onClick,
  disabled,
  ...props
}: ComponentProps<typeof Button>) {
  const { file, remove } = useUploadItem();
  const upload = useUpload();
  if (!upload.onRemove) return null;
  return (
    <Button
      type="button"
      variant="destructive-soft"
      size="icon-xs"
      {...props}
      disabled={upload.disabled || disabled}
      aria-label={
        props['aria-label'] ??
        `${file.status === 'uploading' ? upload.text.cancel : upload.text.remove}: ${file.name}`
      }
      data-slot="file-upload-remove"
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented && !upload.disabled && !disabled) remove(event);
        return result;
      }}
      className={cn(
        'pointer-events-none opacity-0 transition-opacity duration-150 motion-reduce:transition-none focus-visible:pointer-events-auto focus-visible:opacity-100 group-focus-within/row:pointer-events-auto group-focus-within/row:opacity-100 group-hover/row:pointer-events-auto group-hover/row:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100',
        className,
      )}
    >
      {children ??
        (file.status === 'uploading' ? (
          <X aria-hidden="true" className="size-4" />
        ) : (
          <Trash2 aria-hidden="true" className="size-4" />
        ))}
    </Button>
  );
}
function FileUploadRetry({
  className,
  children,
  onClick,
  disabled,
  ...props
}: ComponentProps<typeof Button>) {
  const { file } = useUploadItem();
  const upload = useUpload();
  if (!upload.onRetry || file.status !== 'error') return null;
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      {...props}
      disabled={upload.disabled || disabled}
      aria-label={props['aria-label'] ?? `${upload.text.retry}: ${file.name}`}
      data-slot="file-upload-retry"
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented && !upload.disabled && !disabled) upload.onRetry?.(file.id);
        return result;
      }}
      className={cn('text-muted-foreground', className)}
    >
      {children ?? <RotateCcw aria-hidden="true" className="size-4" />}
    </Button>
  );
}

export type { FileInputOptions, FileInputValueChangeDetails } from '@ui-sdk/core/file-input';
export type { FileRejection } from '@ui-sdk/react/file-input';
export { createFileInputController, formatFileSize, relativePath } from '@ui-sdk/react/file-input';

export {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
  FileUpload,
  FileUploadBody,
  FileUploadClose,
  FileUploadDescription,
  FileUploadDropzone,
  FileUploadError,
  type FileUploadFile,
  FileUploadFooter,
  FileUploadGraphic,
  FileUploadHeader,
  FileUploadHint,
  FileUploadIcon,
  FileUploadItem,
  FileUploadItemActions,
  FileUploadItemContent,
  FileUploadItemName,
  FileUploadItemPreview,
  FileUploadItemSize,
  FileUploadItemStatus,
  FileUploadList,
  FileUploadPrompt,
  type FileUploadRejection,
  FileUploadRemove,
  FileUploadRetry,
  FileUploadTitle,
  FileUploadTrigger,
};
