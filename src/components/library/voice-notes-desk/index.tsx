'use client';

import {
  type ComponentProps,
  type ReactNode,
  type Ref,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/library/alert-dialog';
import {
  AudioPlayer,
  AudioPlayerDownload,
  AudioPlayerMute,
  AudioPlayerPlay,
  AudioPlayerSeek,
  AudioPlayerTime,
  formatAudioTime,
  useAudioPlayer,
} from '@/components/library/audio-player';
import { AudioVisualizer } from '@/components/library/audio-visualizer';
import { Button } from '@/components/library/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/library/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import {
  DvAudioVisualizer,
  DvClock,
  DvDots,
  DvDownload,
  DvFileAudio,
  DvMessage,
  DvMicrophone,
  DvPause,
  DvPencil,
  DvPlay,
  DvSidebar,
  DvStop,
  DvTrash,
} from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import {
  createResizableController,
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from '@/components/library/resizable';
import { Separator } from '@/components/library/separator';
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineItem,
  TimelineMarker,
} from '@/components/library/timeline';
import {
  TokenInput,
  TokenInputEditor,
  type TokenInputValue,
} from '@/components/library/token-input';
import {
  type TriggerDefinition,
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/library/trigger-menu';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { ValueTransition } from '@/hooks/use-value-transition';
import { slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';
import { deleteNote, readNotes, type VoiceComment, type VoiceNote, writeNote } from './storage';
import { useVoiceRecorder } from './use-voice-recorder';

type VoiceNotesDeskProps = ComponentProps<'section'> & {
  storageKey?: string;
  people?: { value: string; label: string }[];
  sample?: Pick<VoiceNote, 'title' | 'comments'> & { src: string };
};

const sampleId = 'sample';
const defaultPeople = [
  { value: 'alex', label: 'Alex Morgan' },
  { value: 'ines', label: 'Inès Moreau' },
  { value: 'sam', label: 'Sam Rivera' },
];

const recordingDate = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

function recordingFilename(note: VoiceNote) {
  const audio = note.audio;
  const extension =
    typeof audio === 'string'
      ? 'mp3'
      : audio.type.includes('mp4')
        ? 'm4a'
        : audio.type.includes('ogg')
          ? 'ogg'
          : 'webm';
  return `${note.title.replace(/[^\p{L}\p{N}_-]+/gu, '-') || 'recording'}.${extension}`;
}

function downloadRecording(note: VoiceNote) {
  const link = document.createElement('a');
  const source = typeof note.audio === 'string' ? note.audio : URL.createObjectURL(note.audio);
  link.href = source;
  link.download = recordingFilename(note);
  link.click();
  if (typeof note.audio !== 'string') window.setTimeout(() => URL.revokeObjectURL(source), 1000);
}

function DeleteRecording({
  onDelete,
  open,
  onOpenChange,
}: {
  onDelete: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      {open === undefined && (
        <AlertDialogTrigger aria-label="Delete recording" size="icon-md" variant="ghost">
          <DvTrash aria-hidden="true" />
        </AlertDialogTrigger>
      )}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this recording?</AlertDialogTitle>
          <AlertDialogDescription>
            The audio and its timestamped notes will be removed from this browser.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose value="cancel">Keep recording</AlertDialogClose>
          <AlertDialogClose
            value="confirm"
            variant="destructive"
            data-agent-confirm="Delete this recording and its timestamped notes."
            onClick={onDelete}
          >
            Delete recording permanently
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function RenameRecording({
  note,
  onSave,
  onClose,
}: {
  note: VoiceNote;
  onSave: (note: VoiceNote) => void;
  onClose: () => void;
}) {
  const id = useId();
  const [title, setTitle] = useState(note.title);

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent showClose={false} className="max-w-sm">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const nextTitle = title.trim();
            if (!nextTitle) return;
            onSave({ ...note, title: nextTitle });
            onClose();
          }}
        >
          <DialogHeader>
            <DialogTitle>Rename recording</DialogTitle>
          </DialogHeader>
          <DialogBody className="grid gap-2">
            <Label htmlFor={id}>Recording name</Label>
            <Input
              id={id}
              value={title}
              onChange={(event) => setTitle(event.currentTarget.value)}
              maxLength={100}
              required
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose size={'md'}>Cancel</DialogClose>
            <Button type="submit" disabled={!title.trim()}>
              Save name
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function RecordingActions({
  note,
  onRename,
  onDelete,
}: {
  note: VoiceNote;
  onRename: () => void;
  onDelete: () => void;
}) {
  return (
    <DropdownMenu size="xs">
      <DropdownMenuTrigger
        variant="ghost"
        size="icon-xs"
        aria-label={`Actions for ${note.title}`}
        className="me-1 shrink-0 text-muted-foreground hover:bg-transparent"
      >
        <DvDots aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={() => onRename()}>
          <DvPencil aria-hidden="true" /> Rename
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => downloadRecording(note)}>
          <DvDownload aria-hidden="true" /> Download audio
        </DropdownMenuItem>
        {note.id !== sampleId && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive onSelect={() => onDelete()}>
              <DvTrash aria-hidden="true" /> Delete recording
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function RecordingReview({
  children,
  comments,
  people,
  onAdd,
}: {
  children: ReactNode;
  comments: VoiceComment[];
  people: NonNullable<VoiceNotesDeskProps['people']>;
  onAdd: (comment: VoiceComment) => void;
}) {
  const id = useId();
  const { media, seek } = useAudioPlayer();
  const [draft, setDraft] = useState<TokenInputValue>([]);
  const [time, setTime] = useState<number>();
  const text = draft
    .map((part) => (typeof part === 'string' ? part : `@${part.label}`))
    .join('')
    .trim();
  const triggers: TriggerDefinition[] = [{ char: '@', type: 'mention', items: people }];

  return (
    <section
      className="grid min-h-0 gap-4 @max-2xl:grid-rows-[minmax(0,1fr)_auto]"
      aria-label="Recording review"
    >
      <div
        data-slot="voice-review-scroll"
        className="grid min-h-0 content-start gap-4 @max-2xl:scroll-fade @max-2xl:overflow-y-auto @max-2xl:overscroll-contain"
      >
        {children}
        <section aria-labelledby={id} className="grid gap-4">
          <div className="flex items-center gap-3">
            <h3 id={id} className="m-0 flex shrink-0 items-center gap-2 text-sm font-semibold">
              <DvMessage aria-hidden="true" className="size-4 text-muted-foreground" />
              Timestamped notes
            </h3>
            <Separator className="w-auto flex-1" />
          </div>
          <div
            data-slot="voice-notes-list"
            className="min-h-16 min-w-0 @2xl:scroll-fade @2xl:max-h-64 @2xl:overflow-y-auto @2xl:overscroll-contain"
          >
            {comments.length ? (
              <Timeline aria-label="Notes by playback time">
                {comments
                  .toSorted((a, b) => a.time - b.time)
                  .map((comment) => (
                    <TimelineItem key={comment.id}>
                      <TimelineMarker>
                        <DvClock aria-hidden="true" />
                      </TimelineMarker>
                      <TimelineConnector />
                      <TimelineContent className="min-w-0">
                        <Button
                          variant="ghost"
                          size="xs"
                          className=" tabular-nums"
                          aria-label={`Seek to ${formatAudioTime(comment.time)}`}
                          onClick={() => seek(comment.time)}
                        >
                          {formatAudioTime(comment.time)}
                        </Button>
                        <p className="m-0 wrap-anywhere whitespace-pre-wrap text-sm">
                          {comment.text}
                        </p>
                      </TimelineContent>
                    </TimelineItem>
                  ))}
              </Timeline>
            ) : (
              <p className="m-0 text-sm text-muted-foreground">No notes on this recording yet.</p>
            )}
          </div>
        </section>
      </div>
      <form
        data-slot="voice-note-composer"
        className="grid min-w-0 gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!text) return;
          onAdd({ id: crypto.randomUUID(), time: time ?? media.current?.currentTime ?? 0, text });
          setDraft([]);
          setTime(undefined);
        }}
      >
        <TokenInput value={draft} onValueChange={setDraft} size="sm">
          <TokenInputEditor
            aria-label="Timestamped note"
            placeholder="Write a note or type @ to mention someone…"
          />
          <TriggerMenu triggers={triggers} autoHighlight>
            <TriggerMenuStatus />
            <TriggerMenuContent>
              <TriggerMenuEmpty>No matching teammate.</TriggerMenuEmpty>
              <TriggerMenuList />
            </TriggerMenuContent>
          </TriggerMenu>
        </TokenInput>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => setTime(media.current?.currentTime ?? 0)}
          >
            <DvClock aria-hidden="true" />
            {time === undefined ? (
              'Pin playhead'
            ) : (
              <ValueTransition value={`Pinned at ${formatAudioTime(time)}`} />
            )}
          </Button>
          <Button type="submit" size="sm" disabled={!text}>
            Add note
          </Button>
        </div>
      </form>
    </section>
  );
}

type RecordingMonitorProps = Pick<
  ReturnType<typeof useVoiceRecorder>,
  'elapsed' | 'phase' | 'stream' | 'togglePause'
>;

function RecordingMonitor({ elapsed, phase, stream, togglePause }: RecordingMonitorProps) {
  const recording = phase === 'recording';
  const paused = phase === 'paused';

  return (
    <div data-slot="voice-recording-monitor" className="flex h-full min-w-0 flex-col gap-2">
      <div className="flex items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
        <span role="status" className="flex items-center gap-2">
          <span
            className={cn(
              'size-1.5 rounded-full',
              recording ? 'bg-destructive' : 'bg-muted-foreground',
            )}
            aria-hidden="true"
          />
          {recording ? 'Recording' : paused ? 'Paused' : 'Saving recording…'}
        </span>
        <span className="tabular-nums">
          <span className="sr-only">Recording duration </span>
          <ValueTransition value={formatAudioTime(elapsed)} />
        </span>
      </div>
      <div className={cn('relative min-h-5 flex-1', !recording && 'opacity-60')}>
        <AudioVisualizer
          aria-hidden="true"
          mediaStream={stream}
          enabled={recording}
          variant="bars"
          barCount={32}
          frameRate={30}
          className="absolute inset-0 size-full text-(--voice-desk-accent)"
        />
      </div>
      <div className="flex justify-end">
        <Button
          size="sm"
          variant="secondary"
          onClick={togglePause}
          disabled={!recording && !paused}
        >
          {paused ? <DvPlay aria-hidden="true" /> : <DvPause aria-hidden="true" />}
          {paused ? 'Resume' : 'Pause'}
        </Button>
      </div>
    </div>
  );
}

function RecordingWorkspace({
  note,
  monitor,
  mediaRef,
  people,
  onUpdate,
  onDelete,
}: {
  note: VoiceNote;
  monitor?: RecordingMonitorProps;
  mediaRef: Ref<HTMLAudioElement>;
  people: NonNullable<VoiceNotesDeskProps['people']>;
  onUpdate: (note: VoiceNote) => void;
  onDelete: () => void;
}) {
  const [objectUrl, setObjectUrl] = useState<string>();
  const titleId = useId();
  const audio = note.audio;
  useEffect(() => {
    if (typeof audio === 'string') return;
    const url = URL.createObjectURL(audio);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [audio]);

  const src = typeof audio === 'string' ? audio : objectUrl;

  return (
    <div className="grid min-w-0 gap-5 p-4 sm:p-5 @max-2xl:h-full @max-2xl:grid-rows-[auto_minmax(0,1fr)]">
      <div className="flex min-w-0 items-start justify-between gap-2">
        <div className="min-w-0 grow">
          <Label htmlFor={titleId} className="sr-only">
            Recording title
          </Label>
          <Input
            key={note.title}
            id={titleId}
            defaultValue={note.title}
            maxLength={100}
            variant="ghost"
            className="font-semibold tracking-tight"
            onBlur={(event) => {
              const title = event.currentTarget.value.trim() || note.title;
              event.currentTarget.value = title;
              if (title !== note.title) onUpdate({ ...note, title });
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing)
                event.currentTarget.blur();
            }}
          />
        </div>
        {note.id !== sampleId && <DeleteRecording onDelete={onDelete} />}
      </div>
      {src ? (
        <AudioPlayer
          src={src}
          mediaRef={mediaRef}
          unstyled
          aria-label="Recording playback"
          className="grid min-h-0 min-w-0"
        >
          <RecordingReview
            comments={note.comments}
            people={people}
            onAdd={(comment) => onUpdate({ ...note, comments: [...note.comments, comment] })}
          >
            <div className="grid gap-2 rounded-xl border border-border/80 bg-card/55 bg-linear-to-r from-(--voice-desk-tint) via-transparent to-(--voice-desk-gradient-end) p-3 ring-1 ring-foreground/5 ring-inset backdrop-blur-md">
              <div className="relative min-w-0">
                <div className={cn('grid gap-2', monitor && 'invisible')}>
                  <AudioPlayerSeek
                    variant="wave-filled"
                    aria-label="Seek recording"
                    step={0.1}
                    className="text-(--voice-desk-accent) [--audio-waveform-playhead:var(--voice-desk-accent)] [--audio-waveform-unplayed:var(--voice-desk-accent)]"
                  />
                  <div className="flex flex-wrap items-center gap-1">
                    <AudioPlayerPlay
                      size={'icon-sm'}
                      aria-label="Play or pause recording"
                      disabled={Boolean(monitor)}
                    />
                    <AudioPlayerMute size={'icon-sm'} aria-label="Mute or unmute recording" />
                    <span className="flex grow items-center gap-1 px-2">
                      <AudioPlayerTime mode="elapsed" />
                      <span aria-hidden="true" className="text-xs text-muted-foreground">
                        /
                      </span>
                      <AudioPlayerTime mode="duration" />
                    </span>
                    <AudioPlayerDownload
                      size="icon-sm"
                      download={recordingFilename(note)}
                      aria-label="Download recording"
                    >
                      <DvDownload aria-hidden="true" />
                    </AudioPlayerDownload>
                  </div>
                </div>
                {monitor && (
                  <div className="absolute inset-0">
                    <RecordingMonitor {...monitor} />
                  </div>
                )}
              </div>
            </div>
          </RecordingReview>
        </AudioPlayer>
      ) : (
        <p role="status" className="text-sm text-muted-foreground">
          Loading recording…
        </p>
      )}
    </div>
  );
}

function VoiceNotesDesk({
  storageKey = 'default',
  people = defaultPeople,
  sample,
  className,
  ...props
}: VoiceNotesDeskProps) {
  return (
    <VoiceNotesWorkspace
      key={storageKey}
      {...props}
      storageKey={storageKey}
      people={people}
      sample={sample}
      className={className}
    />
  );
}

function VoiceNotesWorkspace({
  storageKey,
  people = defaultPeople,
  sample,
  className,
  ...props
}: VoiceNotesDeskProps & { storageKey: string }) {
  const titleId = useId();
  const playback = useRef<HTMLAudioElement>(null);
  const sidebarId = `${titleId}-recordings`;
  const [split] = useState(() => createResizableController());
  const splitRef = useRef<HTMLDivElement>(null);
  const [vertical, setVertical] = useState(true);

  useEffect(() => {
    const layout = splitRef.current;
    const container = layout?.closest('[data-slot="voice-notes-desk"]');
    if (!layout || !container) return;

    function updateOrientation() {
      if (layout)
        setVertical(getComputedStyle(layout).getPropertyValue('--voice-desk-wide').trim() !== '1');
    }

    updateOrientation();
    const observer = new ResizeObserver(updateOrientation);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  const [notes, setNotes] = useState<VoiceNote[]>([]);
  const [selectedId, setSelectedId] = useState<string>();
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [action, setAction] = useState<{ type: 'rename' | 'delete'; id: string }>();
  const { containerRef, highlightStyle } = useSlidingHighlight();

  useEffect(() => {
    let current = true;
    void readNotes(storageKey)
      .then(
        (stored) => {
          if (current) setNotes(stored);
        },
        () => {
          if (current) setStorageError(true);
        },
      )
      .finally(() => {
        if (current) setLoaded(true);
      });
    return () => {
      current = false;
    };
  }, [storageKey]);

  function save(note: VoiceNote) {
    setNotes((previous) => [...previous.filter(({ id }) => id !== note.id), note]);
    void writeNote(storageKey, note).catch(() => setStorageError(true));
  }

  const capture = useVoiceRecorder((audio) => {
    const createdAt = Date.now();
    const note = {
      id: crypto.randomUUID(),
      title: `Voice note · ${recordingDate.format(createdAt)}`,
      createdAt,
      audio,
      comments: [],
    };
    save(note);
    setSelectedId(note.id);
  });

  const canStop = capture.phase === 'recording' || capture.phase === 'paused';
  const monitor = canStop || capture.phase === 'saving' ? capture : undefined;
  const recordings = notes
    .filter(({ id }) => id !== sampleId)
    .sort((a, b) => b.createdAt - a.createdAt);
  if (sample) {
    const savedSample = notes.find(({ id }) => id === sampleId);
    recordings.push({
      id: sampleId,
      title: savedSample?.title ?? sample.title,
      createdAt: 0,
      audio: sample.src,
      comments: savedSample?.comments ?? sample.comments,
    });
  }
  const selected = loaded
    ? (recordings.find(({ id }) => id === selectedId) ?? recordings[0])
    : undefined;
  const actionNote = action && recordings.find(({ id }) => id === action.id);

  function remove(note: VoiceNote) {
    setNotes((previous) => previous.filter(({ id }) => id !== note.id));
    void deleteNote(storageKey, note.id).catch(() => setStorageError(true));
  }

  return (
    <section
      {...props}
      data-slot="voice-notes-desk"
      aria-labelledby={titleId}
      className={cn(
        '@container w-full min-w-0 rounded-lg border border-border bg-card text-card-foreground shadow-sm [--voice-desk-accent:color-mix(in_oklab,var(--chart-2)_65%,var(--foreground))] [--voice-desk-tint:color-mix(in_oklab,var(--voice-desk-accent)_9%,transparent)]',
        className,
      )}
    >
      <header className="flex  items-center justify-between gap-3 p-3">
        <h2
          id={titleId}
          className="m-0 flex items-center gap-2 text-lg font-semibold tracking-tight text-nowrap"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-(--voice-desk-tint) text-(--voice-desk-accent)">
            <DvAudioVisualizer aria-hidden="true" className="size-5" />
          </span>
          Voice Notes Desk
        </h2>
        <Button
          size="sm"
          variant={canStop ? 'secondary' : 'primary'}
          disabled={!loaded || capture.phase === 'requesting' || capture.phase === 'saving'}
          onClick={() => {
            if (canStop) {
              capture.finish();
            } else {
              playback.current?.pause();
              void capture.record();
            }
          }}
        >
          {canStop ? (
            <>
              <DvStop aria-hidden="true" /> Stop recording
            </>
          ) : (
            <>
              <DvMicrophone aria-hidden="true" />
              {capture.phase === 'requesting'
                ? 'Connecting…'
                : capture.phase === 'saving'
                  ? 'Saving…'
                  : 'Record voice'}
            </>
          )}
        </Button>
      </header>
      <Separator />
      {(capture.error || storageError) && (
        <div className="grid gap-1 px-4 py-3 text-sm sm:px-5">
          {capture.error && (
            <p role="alert" className="m-0 text-destructive">
              {capture.error}
            </p>
          )}
          {storageError && (
            <p role="status" className="m-0 text-muted-foreground">
              Browser storage had a problem. Download any new recordings before closing this page.
            </p>
          )}
        </div>
      )}
      <Resizable
        aria-label="Voice desk panes"
        controller={split}
        ref={splitRef}
        orientation={vertical ? 'vertical' : 'horizontal'}
        className={cn(
          'min-w-0 rounded-none border-0 bg-transparent shadow-none @2xl:[--voice-desk-wide:1]',
          vertical ? 'h-[clamp(25rem,68dvh,36rem)]' : 'h-auto',
        )}
      >
        <ResizablePanel
          id={sidebarId}
          collapsible
          collapsedSize="3.5rem"
          defaultSize={28}
          minSize={18}
          maxSize={42}
          className="group/recordings"
        >
          {({ collapsed }) => (
            <aside
              aria-label="Recordings"
              className="flex h-full min-h-0 min-w-0 flex-col bg-muted/30 p-3 @2xl:group-data-collapsed/recordings:px-2"
            >
              <div className="mb-1 flex shrink-0 items-center justify-between gap-1 @2xl:group-data-collapsed/recordings:justify-center">
                <h3 className="m-0 px-1 text-xs font-medium text-muted-foreground @2xl:group-data-collapsed/recordings:sr-only">
                  Recordings
                </h3>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Toggle recordings sidebar"
                  aria-controls={sidebarId}
                  aria-expanded={!collapsed}
                  title="Toggle recordings sidebar"
                  className="@2xl:inline-flex"
                  onClick={() => {
                    if (split.isCollapsed(sidebarId)) split.expand(sidebarId);
                    else split.collapse(sidebarId);
                  }}
                >
                  <DvSidebar aria-hidden="true" />
                </Button>
              </div>
              <div className="relative min-h-0 flex-1" hidden={vertical && collapsed}>
                {recordings.length ? (
                  <div className="scroll-fade absolute inset-0 overflow-y-auto overscroll-contain">
                    <div ref={containerRef} className="relative isolate [--concentric-inset:0px]">
                      <span
                        aria-hidden="true"
                        data-slot="recordings-highlight"
                        style={highlightStyle}
                        className={cn(
                          slidingHighlight,
                          'bg-accent text-accent-foreground rounded-lg',
                        )}
                      />
                      <ul className="m-0 grid list-none content-start gap-1 p-0">
                        {recordings.map((note) => (
                          <li
                            key={note.id}
                            data-highlight-item=""
                            data-selected={note.id === selected?.id ? '' : undefined}
                            className={cn(
                              'flex min-w-0 items-center rounded-lg data-[selected]:bg-(--voice-desk-tint)',
                              collapsed && 'mx-auto w-fit',
                            )}
                          >
                            <Button
                              variant="ghost"
                              size={collapsed ? 'icon-sm' : 'sm'}
                              aria-label={collapsed ? note.title : undefined}
                              title={collapsed ? note.title : undefined}
                              aria-current={note.id === selected?.id ? 'true' : undefined}
                              className={cn(
                                'hover:bg-transparent aria-[current=true]:text-(--voice-desk-accent)',
                                !collapsed && 'min-w-0 flex-1 justify-start gap-2.5 text-start',
                              )}
                              onClick={() => setSelectedId(note.id)}
                            >
                              <DvFileAudio aria-hidden="true" className="shrink-0" />
                              {!collapsed && <span className="truncate">{note.title}</span>}
                            </Button>
                            {!collapsed && (
                              <RecordingActions
                                note={note}
                                onRename={() => setAction({ type: 'rename', id: note.id })}
                                onDelete={() => setAction({ type: 'delete', id: note.id })}
                              />
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="m-0 px-1 text-sm text-muted-foreground @2xl:group-data-collapsed/recordings:hidden">
                    {loaded ? 'No recordings yet.' : 'Loading recordings…'}
                  </p>
                )}
              </div>
            </aside>
          )}
        </ResizablePanel>
        <ResizableHandle aria-label="Resize recordings sidebar" withHandle />
        <ResizablePanel
          defaultSize={72}
          minSize={58}
          className={vertical ? undefined : 'overflow-visible'}
        >
          {selected ? (
            <RecordingWorkspace
              key={selected.id}
              note={selected}
              monitor={monitor}
              mediaRef={playback}
              people={people}
              onUpdate={save}
              onDelete={() => remove(selected)}
            />
          ) : (
            <div className="flex min-h-52 flex-col items-center justify-center gap-2 p-5 text-center">
              {monitor ? (
                <div className="h-28 w-full max-w-sm">
                  <RecordingMonitor {...monitor} />
                </div>
              ) : (
                <>
                  <DvMicrophone aria-hidden="true" className="size-6 text-muted-foreground" />
                  <p className="m-0 text-sm font-semibold">
                    {loaded ? 'Record your first voice note' : 'Opening your desk'}
                  </p>
                  <p className="m-0 text-sm text-muted-foreground">
                    Recordings and notes stay in this browser.
                  </p>
                </>
              )}
            </div>
          )}
        </ResizablePanel>
      </Resizable>
      {actionNote && action?.type === 'rename' && (
        <RenameRecording
          key={actionNote.id}
          note={actionNote}
          onSave={save}
          onClose={() => setAction(undefined)}
        />
      )}
      {actionNote && action?.type === 'delete' && (
        <DeleteRecording
          open
          onOpenChange={(open) => {
            if (!open) setAction(undefined);
          }}
          onDelete={() => {
            remove(actionNote);
            setAction(undefined);
          }}
        />
      )}
    </section>
  );
}

export { VoiceNotesDesk, type VoiceNotesDeskProps };
