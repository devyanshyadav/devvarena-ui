'use client';

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from '@ui-sdk/react/slider';
import { cva } from 'class-variance-authority';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Loader2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Shuffle,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type Ref,
  type RefObject,
  type SyntheticEvent,
  useCallback,
  useContext,
  useEffect,
  useEffectEvent,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Button, type ButtonProps } from '@/components/library/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItemIndicator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import { Separator } from '@/components/library/separator';
import { ValueTransition } from '@/hooks/use-value-transition';
import {
  concentricRadius,
  controlTextSizes,
  focusRing,
  type StandardControlSize,
  surfaceFooterRadius,
  surfaceHeaderRadius,
  surfacePadding,
  surfaceRegionInset,
} from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';
import {
  type AudioPlayerPlaybackStatus,
  type AudioPlayerRange,
  bounded,
  createAudioClock,
  formatAudioTime,
  getAudioPlayerStatus,
  initialProgress,
  initialState,
  type MediaState,
  type ProgressState,
  readRanges,
  sameRanges,
  seekBounds,
} from './engine';

const audioPlayerSizes = cva(
  `flex w-full min-w-0 flex-col rounded-lg border border-border bg-card text-card-foreground shadow-sm ${surfacePadding}`,
  {
    variants: {
      size: {
        xs: `${controlTextSizes.xs} gap-3 [--surface-padding:1.3rem] [--audio-waveform-height:1.75rem]`,
        sm: `${controlTextSizes.sm} gap-4 [--surface-padding:1.35rem] [--audio-waveform-height:2.25rem]`,
        md: `${controlTextSizes.md} gap-6 [--surface-padding:1.5rem] [--audio-waveform-height:2.75rem]`,
        lg: `${controlTextSizes.lg} gap-7 [--surface-padding:1.75rem] [--audio-waveform-height:3.25rem]`,
      } satisfies Record<StandardControlSize, string>,
    },
    defaultVariants: { size: 'md' },
  },
);

type AudioContextValue = MediaState & {
  src: string;
  media: RefObject<HTMLAudioElement | null>;
  play: () => Promise<boolean>;
  pause: () => void;
  stop: () => void;
  status: AudioPlayerPlaybackStatus;
  toggle: () => void;
  seek: (seconds: number) => void;
  changeVolume: (value: number) => void;
  toggleMute: () => void;
  changeRate: (value: number) => void;
  changeLoop: (value: boolean) => void;
};
const AudioContext = createContext<AudioContextValue | null>(null);
const AudioEndContext = createContext<RefObject<
  Set<(event: SyntheticEvent<HTMLAudioElement>) => void>
> | null>(null);
const AudioClockContext = createContext<ReturnType<typeof createAudioClock> | null>(null);
function useAudioTimeSelection<Value>(select: (time: number) => Value) {
  const clock = useContext(AudioClockContext);
  if (!clock) throw new Error('Audio Player parts must be inside AudioPlayer.');
  return useSyncExternalStore(
    clock.subscribe,
    () => select(clock.read()),
    () => select(0),
  );
}
const AudioProgressContext = createContext<ProgressState | null>(null);
/** Transport state and stable commands; does not subscribe to elapsed-time ticks. */
function useAudioPlayer() {
  const value = useContext(AudioContext);
  if (!value) throw new Error('Audio Player parts must be inside AudioPlayer.');
  return value;
}
/** Subscribe only when a custom UI needs elapsed time or native media ranges. */
function useAudioPlayerProgress() {
  const value = useContext(AudioProgressContext);
  if (!value) throw new Error('Audio Player progress must be inside AudioPlayer.');
  return value;
}

type AudioPlayerProps = ComponentProps<'section'> & {
  src: string;
  size?: StandardControlSize;
  /** Remove only the root surface styling; compose any UI with the public hooks. */
  unstyled?: boolean;
  defaultVolume?: number;
  defaultPlaybackRate?: number;
  audioProps?: Omit<ComponentProps<'audio'>, 'src' | 'children' | 'ref'>;
  mediaRef?: Ref<HTMLAudioElement>;
};

function AudioPlayer({
  src,
  size = 'md',
  audioProps,
  mediaRef,
  unstyled = false,
  defaultVolume = 1,
  defaultPlaybackRate = 1,
  className,
  children,
  ...props
}: AudioPlayerProps) {
  const media = useRef<HTMLAudioElement>(null);
  const [clock] = useState(createAudioClock);
  const endHandlers = useRef(new Set<(event: SyntheticEvent<HTMLAudioElement>) => void>());
  const request = useRef(0);
  const requested = useRef(false);
  const previousSource = useRef(src);
  const initial = useRef({
    ...initialState,
    volume: bounded(defaultVolume, 0, 1, 1),
    rate: bounded(defaultPlaybackRate, 0.25, 4, 1),
    muted: audioProps?.muted ?? false,
    loop: audioProps?.loop ?? false,
  });
  const lastVolume = useRef(initial.current.volume || 1);
  const [state, setState] = useState(initial.current);
  const [progress, setProgress] = useState(initialProgress);
  useImperativeHandle(mediaRef, () => {
    if (!media.current) throw new Error('Audio element is not mounted.');
    return media.current;
  }, []);
  useEffect(() => {
    const element = media.current;
    if (element) {
      element.volume = initial.current.volume;
      try {
        element.playbackRate = initial.current.rate;
        element.defaultPlaybackRate = element.playbackRate;
      } catch {
        setState((previous) => ({
          ...previous,
          rate: element.playbackRate,
          error: 'This browser does not support the requested playback speed.',
        }));
      }
    }
    if (element)
      setState((previous) =>
        previous.volume === element.volume && previous.rate === element.playbackRate
          ? previous
          : { ...previous, volume: element.volume, rate: element.playbackRate },
      );
    return () => {
      request.current++;
      element?.pause();
    };
  }, []);
  const updateProgress = useCallback(
    (element: HTMLAudioElement, reset = false) => {
      const next = reset
        ? initialProgress
        : {
            time: Number.isFinite(element.currentTime) ? element.currentTime : 0,
            buffered: readRanges(element.buffered),
            seekable: readRanges(element.seekable),
          };
      clock.update(next.time);
      setProgress((previous) =>
        previous.time === next.time &&
        sameRanges(previous.buffered, next.buffered) &&
        sameRanges(previous.seekable, next.seekable)
          ? previous
          : next,
      );
    },
    [clock],
  );
  const sync = useCallback(
    (element: HTMLAudioElement, type: string) => {
      const reset = type === 'emptied' || type === 'loadstart';
      updateProgress(element, reset);
      if (element.volume > 0) lastVolume.current = element.volume;
      const mediaError = element.error
        ? 'This audio could not be loaded. Check the source or try playing again.'
        : '';
      setState((previous) => {
        const duration =
          reset || Number.isNaN(element.duration) ? 0 : Math.max(0, element.duration);
        const next = {
          loading: !element.error && (reset || element.readyState < 1),
          hasPlayed: reset ? false : previous.hasPlayed || type === 'play' || type === 'playing',
          stopped: reset || type === 'play' || type === 'playing' ? false : previous.stopped,
          playing: !element.paused && !element.ended,
          pending: ['playing', 'pause', 'ended', 'error'].includes(type) ? false : previous.pending,
          buffering:
            type === 'waiting'
              ? true
              : reset || ['playing', 'canplay', 'pause', 'ended', 'error'].includes(type)
                ? false
                : previous.buffering,
          seeking: element.seeking,
          ended: element.ended,
          canSeek:
            !reset && ((Number.isFinite(duration) && duration > 0) || element.seekable.length > 0),
          duration,
          volume: element.volume,
          muted: element.muted,
          rate: element.playbackRate,
          loop: element.loop,
          error: reset || type === 'playing' ? '' : mediaError || previous.error,
        };
        return (Object.keys(next) as (keyof MediaState)[]).every(
          (key) => next[key] === previous[key],
        )
          ? previous
          : next;
      });
    },
    [updateProgress],
  );
  useEffect(() => {
    const element = media.current;
    const changed = previousSource.current !== src;
    if (changed) {
      previousSource.current = src;
      request.current++;
      requested.current = false;
      clock.update(0);
      setProgress(initialProgress);
      setState((previous) => ({
        ...previous,
        loading: false,
        hasPlayed: false,
        stopped: false,
        playing: false,
        pending: false,
        buffering: false,
        seeking: false,
        ended: false,
        duration: 0,
        canSeek: false,
        error: '',
      }));
    }
    // Reconcile cached metadata and loop-property changes from the same native snapshot.
    if (src && element && (element.readyState >= 1 || element.error)) sync(element, 'initial');
    else if (audioProps?.loop !== undefined)
      setState((previous) =>
        previous.loop === audioProps.loop
          ? previous
          : { ...previous, loop: audioProps.loop ?? false },
      );
  }, [src, audioProps?.loop, sync, clock]);
  const handleMediaEvent =
    (callback?: ComponentProps<'audio'>['onPlay']) => (event: SyntheticEvent<HTMLAudioElement>) => {
      if (event.type === 'pause' || event.type === 'ended') requested.current = false;
      if (event.type === 'timeupdate') updateProgress(event.currentTarget);
      else sync(event.currentTarget, event.type);
      if (event.type === 'ended') for (const handler of endHandlers.current) handler(event);
      callback?.(event);
    };
  const pause = useCallback(() => {
    request.current++;
    requested.current = false;
    media.current?.pause();
    setState((previous) => ({ ...previous, pending: false, playing: false, buffering: false }));
  }, []);
  const play = useCallback(async () => {
    const element = media.current;
    if (!element?.getAttribute('src')) return false;
    if (element.error) element.load();
    const source = element.src;
    const token = ++request.current;
    requested.current = true;
    setState((previous) => ({ ...previous, stopped: false, pending: true, error: '' }));
    try {
      if (element.ended) element.currentTime = 0;
      await element.play();
      if (token !== request.current || element.src !== source) return false;
      requested.current = false;
      setState((previous) => ({ ...previous, pending: false }));
      return true;
    } catch (error) {
      if (token !== request.current || element.src !== source) return false;
      requested.current = false;
      setState((previous) => ({
        ...previous,
        pending: false,
        playing: false,
        buffering: false,
        error:
          error instanceof Error && error.name === 'AbortError'
            ? ''
            : 'Playback could not start. Check the source and try again.',
      }));
      return false;
    }
  }, []);
  const toggle = useCallback(() => {
    if (!media.current) return;
    if (!media.current.paused || requested.current) pause();
    else void play();
  }, [pause, play]);
  const seek = useCallback(
    (seconds: number) => {
      const element = media.current;
      if (!element || !Number.isFinite(seconds)) return;
      const ranges = readRanges(element.seekable);
      const { min, max } = seekBounds(element.duration, ranges);
      if (max <= min) return;
      let next = Math.min(max, Math.max(min, seconds));
      if (ranges.length && !ranges.some((range) => next >= range.start && next <= range.end)) {
        const edges = ranges.flatMap((range) => [range.start, range.end]);
        next = edges.reduce((closest, edge) =>
          Math.abs(next - edge) < Math.abs(next - closest) ? edge : closest,
        );
      }
      try {
        element.currentTime = next;
        clock.update(next);
        setProgress((previous) => ({ ...previous, time: next }));
      } catch {
        setState((previous) => ({
          ...previous,
          error: 'Seeking is not available for this audio source.',
        }));
      }
    },
    [clock],
  );
  const stop = useCallback(() => {
    pause();
    seek(0);
    setState((previous) => ({ ...previous, stopped: true, ended: false, seeking: false }));
  }, [pause, seek]);
  const changeVolume = useCallback((value: number) => {
    if (!media.current || !Number.isFinite(value)) return;
    if (media.current.volume > 0) lastVolume.current = media.current.volume;
    media.current.volume = Math.min(1, Math.max(0, value));
    if (value > 0) media.current.muted = false;
  }, []);
  const toggleMute = useCallback(() => {
    if (!media.current) return;
    if (media.current.volume === 0) {
      media.current.volume = lastVolume.current;
      media.current.muted = false;
    } else media.current.muted = !media.current.muted;
  }, []);
  const changeRate = useCallback((value: number) => {
    if (!media.current || !Number.isFinite(value) || value < 0.25 || value > 4) return;
    try {
      media.current.playbackRate = value;
      media.current.defaultPlaybackRate = media.current.playbackRate;
    } catch {
      setState((previous) => ({
        ...previous,
        error: 'This browser does not support that playback speed.',
      }));
    }
  }, []);
  const changeLoop = useCallback((value: boolean) => {
    if (!media.current) return;
    media.current.loop = value;
    setState((previous) => (previous.loop === value ? previous : { ...previous, loop: value }));
  }, []);
  const status = getAudioPlayerStatus(state, src);
  const value = useMemo(
    () => ({
      ...state,
      src,
      media,
      play,
      pause,
      stop,
      status,
      toggle,
      seek,
      changeVolume,
      toggleMute,
      changeRate,
      changeLoop,
    }),
    [
      state,
      src,
      play,
      pause,
      stop,
      status,
      toggle,
      seek,
      changeVolume,
      toggleMute,
      changeRate,
      changeLoop,
    ],
  );
  return (
    <AudioClockContext.Provider value={clock}>
      <AudioContext.Provider value={value}>
        <AudioEndContext.Provider value={endHandlers}>
          <AudioProgressContext.Provider value={progress}>
            <section
              {...props}
              data-slot="audio-player"
              data-size={size}
              data-state={status}
              className={cn(!unstyled && audioPlayerSizes({ size }), className)}
            >
              <audio
                {...audioProps}
                ref={media}
                src={src || undefined}
                preload={audioProps?.preload ?? 'metadata'}
                onPlay={handleMediaEvent(audioProps?.onPlay)}
                onPause={handleMediaEvent(audioProps?.onPause)}
                onPlaying={handleMediaEvent(audioProps?.onPlaying)}
                onWaiting={handleMediaEvent(audioProps?.onWaiting)}
                onCanPlay={handleMediaEvent(audioProps?.onCanPlay)}
                onEnded={handleMediaEvent(audioProps?.onEnded)}
                onLoadedMetadata={handleMediaEvent(audioProps?.onLoadedMetadata)}
                onDurationChange={handleMediaEvent(audioProps?.onDurationChange)}
                onTimeUpdate={handleMediaEvent(audioProps?.onTimeUpdate)}
                onProgress={handleMediaEvent(audioProps?.onProgress)}
                onSeeking={handleMediaEvent(audioProps?.onSeeking)}
                onSeeked={handleMediaEvent(audioProps?.onSeeked)}
                onVolumeChange={handleMediaEvent(audioProps?.onVolumeChange)}
                onRateChange={handleMediaEvent(audioProps?.onRateChange)}
                onEmptied={handleMediaEvent(audioProps?.onEmptied)}
                onLoadStart={handleMediaEvent(audioProps?.onLoadStart)}
                onError={handleMediaEvent(audioProps?.onError)}
              />
              {children}
            </section>
          </AudioProgressContext.Provider>
        </AudioEndContext.Provider>
      </AudioContext.Provider>
    </AudioClockContext.Provider>
  );
}

/** Optional cover slot; use an image or consumer-composed artwork. */
function AudioPlayerArtwork({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="audio-player-artwork"
      className={cn('relative isolate min-w-0 overflow-hidden rounded-lg bg-muted', className)}
    />
  );
}

function AudioPlayerHeader({
  separator = false,
  className,
  children,
  ...props
}: ComponentProps<'header'> & { separator?: boolean }) {
  return (
    <header
      {...props}
      data-slot="audio-player-header"
      className={cn(
        surfaceHeaderRadius,
        'relative flex min-w-0 items-center gap-3',
        surfaceRegionInset,
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 bottom-0 w-auto" /> : null}
      {children}
    </header>
  );
}
function AudioPlayerTitle({ className, ...props }: ComponentProps<'h2'>) {
  return (
    <h2
      {...props}
      data-slot="audio-player-title"
      className={cn('text-xl font-semibold tracking-tight [overflow-wrap:anywhere]', className)}
    />
  );
}
function AudioPlayerDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      {...props}
      data-slot="audio-player-description"
      className={cn(
        'mt-1 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]',
        className,
      )}
    />
  );
}
function AudioPlayerFooter({
  separator = true,
  className,
  children,
  ...props
}: ComponentProps<'footer'> & { separator?: boolean }) {
  return (
    <footer
      {...props}
      data-slot="audio-player-footer"
      className={cn(
        surfaceFooterRadius,
        'relative flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-muted-foreground',
        surfaceRegionInset,
        className,
      )}
    >
      {separator ? <Separator className="absolute inset-x-0 top-0 w-auto" /> : null}
      {children}
    </footer>
  );
}

function AudioPlayerControls({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      data-slot="audio-player-controls"
      className={cn('flex min-w-0 flex-wrap items-center gap-2', className)}
    />
  );
}
function AudioPlayerPlay({ children, onClick, disabled, className, ...props }: ButtonProps) {
  const audio = useAudioPlayer();
  const active = audio.playing || audio.pending;
  return (
    <Button
      size="icon-md"
      aria-label={active ? 'Pause audio' : 'Play audio'}
      {...props}
      className={cn('motion-safe:active:scale-[0.96] motion-reduce:transform-none', className)}
      disabled={disabled || !audio.src}
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented) audio.toggle();
        return result;
      }}
    >
      {children ?? (
        <span aria-hidden="true" className="grid size-5 place-items-center">
          <Play
            data-visible={(!audio.playing && !audio.pending && !audio.buffering) || undefined}
            className="col-start-1 row-start-1 size-5 scale-75 opacity-0 blur-[3px] transition-[opacity,filter,scale] duration-200 ease-out data-visible:scale-100 data-visible:opacity-100 data-visible:blur-none motion-reduce:transition-none"
          />
          <Pause
            data-visible={(audio.playing && !audio.pending && !audio.buffering) || undefined}
            className="col-start-1 row-start-1 size-5 scale-75 opacity-0 blur-[3px] transition-[opacity,filter,scale] duration-200 ease-out data-visible:scale-100 data-visible:opacity-100 data-visible:blur-none motion-reduce:transition-none"
          />
          <Loader2
            data-visible={audio.pending || audio.buffering || undefined}
            className="col-start-1 row-start-1 size-5 opacity-0 blur-[3px] transition-[opacity,filter] duration-200 data-visible:opacity-100 data-visible:blur-none data-visible:motion-safe:animate-spin motion-reduce:transition-none"
          />
        </span>
      )}
    </Button>
  );
}
function AudioPlayerSkip({
  seconds = 10,
  children,
  onClick,
  disabled,
  ...props
}: ButtonProps & { seconds?: number }) {
  const audio = useAudioPlayer();
  return (
    <Button
      variant="ghost"
      aria-label={`${seconds < 0 ? 'Back' : 'Forward'} ${Math.abs(seconds)} seconds`}
      {...props}
      disabled={disabled || !audio.canSeek || !Number.isFinite(seconds)}
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented) audio.seek((audio.media.current?.currentTime ?? 0) + seconds);
        return result;
      }}
    >
      {children ?? `${seconds > 0 ? '+' : '−'}${Math.abs(seconds)}s`}
    </Button>
  );
}
function AudioPlayerTime({
  mode = 'elapsed',
  animated = true,
  className,
  ...props
}: ComponentProps<'span'> & { mode?: 'elapsed' | 'duration' | 'remaining'; animated?: boolean }) {
  const { duration } = useAudioPlayer();
  const { time } = useAudioPlayerProgress();
  const value =
    mode === 'elapsed'
      ? time
      : duration > 0
        ? mode === 'duration'
          ? duration
          : Math.max(0, duration - time)
        : NaN;
  const formatted = `${mode === 'remaining' && Number.isFinite(duration) && duration > 0 ? '−' : ''}${duration === Infinity && mode !== 'elapsed' ? 'Live' : formatAudioTime(value)}`;
  return (
    <span
      {...props}
      data-slot="audio-player-time"
      className={cn('text-xs tabular-nums text-muted-foreground', className)}
    >
      <ValueTransition value={formatted} enabled={animated} />
    </span>
  );
}

type AudioSliderProps = Omit<
  ComponentProps<typeof Slider<number>>,
  'value' | 'defaultValue' | 'min' | 'max' | 'orientation' | 'minStepsBetweenThumbs'
>;
const audioSliderClassName =
  'min-w-0 flex-1 [&[data-playback-smoothing=true]:not([data-dragging])_[data-slot=audio-player-slider-indicator]]:duration-250 [&[data-playback-smoothing=true]:not([data-dragging])_[data-slot=audio-player-slider-thumb]]:duration-250';

function AudioSlider({
  className,
  label,
  children,
  buffered,
  ...props
}: ComponentProps<typeof Slider<number>> & {
  label: string;
  buffered?: readonly AudioPlayerRange[];
}) {
  return (
    <Slider<number>
      {...props}
      orientation="horizontal"
      className={
        typeof className === 'function'
          ? (state) => cn(audioSliderClassName, className(state))
          : cn(audioSliderClassName, className)
      }
    >
      {children ?? (
        <SliderControl
          data-slot="audio-player-slider-control"
          className="group/audio-slider relative flex h-10 w-full touch-none items-center select-none data-disabled:opacity-40"
        >
          <SliderTrack
            data-slot="audio-player-slider-track"
            className="relative h-1 w-full overflow-hidden rounded-lg bg-muted"
          >
            {buffered?.map((range) => {
              const min = props.min ?? 0;
              const max = props.max ?? 1;
              const span = max - min;
              const start = Math.max(min, range.start);
              const end = Math.min(max, range.end);
              return span > 0 && end > start ? (
                <span
                  key={range.start}
                  aria-hidden="true"
                  data-slot="audio-player-buffered"
                  className="absolute inset-y-0 bg-foreground/15"
                  style={{
                    insetInlineStart: `${((start - min) / span) * 100}%`,
                    width: `${((end - start) / span) * 100}%`,
                  }}
                />
              ) : null;
            })}
            <SliderIndicator
              data-slot="audio-player-slider-indicator"
              className="relative h-full bg-primary transition-[width] duration-0 ease-linear motion-reduce:transition-none"
            />
          </SliderTrack>
          <SliderThumb
            data-slot="audio-player-slider-thumb"
            aria-label={label}
            className={cn(
              'block size-2.5 shrink-0 rounded-lg border border-border bg-foreground shadow-sm transition-[inset-inline-start,box-shadow] duration-0 ease-linear before:absolute before:-inset-3 hover:ring-3 hover:ring-ring/20 motion-reduce:transition-none',
              focusRing,
            )}
          />
        </SliderControl>
      )}
    </Slider>
  );
}
type AudioPlayerSeekProps = AudioSliderProps & {
  variant?: 'track' | 'wave' | 'wave-filled';
  /** Optional uniformly spaced absolute amplitude peaks (0–1) for large or remote files. */
  peaks?: readonly number[];
};

function AudioPlayerSeek({
  variant = 'track',
  peaks,
  onValueChange,
  step = 1,
  disabled,
  'aria-label': label = 'Playback position',
  ...props
}: AudioPlayerSeekProps) {
  return variant !== 'track' && props.children == null ? (
    <AudioPlayerWaveSeek
      {...props}
      variant={variant}
      peaks={peaks}
      onValueChange={onValueChange}
      step={step}
      disabled={disabled}
      aria-label={label}
    />
  ) : (
    <AudioPlayerDefaultSeek
      {...props}
      onValueChange={onValueChange}
      step={step}
      disabled={disabled}
      aria-label={label}
    />
  );
}

function AudioPlayerDefaultSeek({
  onValueChange,
  step = 1,
  disabled,
  'aria-label': label = 'Playback position',
  ...props
}: AudioSliderProps) {
  const audio = useAudioPlayer();
  const { time, buffered, seekable } = useAudioPlayerProgress();
  const { min, max } = seekBounds(audio.duration, seekable);
  return (
    <AudioSlider
      {...props}
      data-variant="track"
      data-playback-smoothing={audio.playing && !audio.seeking && !audio.buffering}
      label={label}
      min={min}
      max={max > min ? max : min + 1}
      value={Math.max(min, Math.min(time, max))}
      buffered={buffered}
      step={step}
      disabled={disabled || !audio.canSeek}
      format={(value) =>
        audio.duration === Infinity
          ? `${formatAudioTime(value)} in live audio`
          : `${formatAudioTime(value)} of ${formatAudioTime(audio.duration)}`
      }
      onValueChange={(value, details) => {
        onValueChange?.(value, details);
        if (!details.canceled) audio.seek(value);
      }}
    />
  );
}
function AudioPlayerMute({ children, onClick, disabled, ...props }: ButtonProps) {
  const audio = useAudioPlayer();
  const silent = audio.muted || audio.volume === 0;
  return (
    <Button
      variant="ghost"
      size="icon-md"
      aria-label={silent ? 'Unmute audio' : 'Mute audio'}
      aria-pressed={silent}
      {...props}
      disabled={disabled || !audio.src}
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented) audio.toggleMute();
        return result;
      }}
    >
      {children ?? (
        <span aria-hidden="true" className="grid size-4 place-items-center">
          <Volume2
            data-visible={!silent || undefined}
            className="col-start-1 row-start-1 size-4 opacity-0 blur-[3px] transition-[opacity,filter] duration-150 data-visible:opacity-100 data-visible:blur-none motion-reduce:transition-none"
          />
          <VolumeX
            data-visible={silent || undefined}
            className="col-start-1 row-start-1 size-4 opacity-0 blur-[3px] transition-[opacity,filter] duration-150 data-visible:opacity-100 data-visible:blur-none motion-reduce:transition-none"
          />
        </span>
      )}
    </Button>
  );
}
function AudioPlayerVolume({
  onValueChange,
  step = 0.01,
  disabled,
  'aria-label': label = 'Volume',
  ...props
}: AudioSliderProps) {
  const audio = useAudioPlayer();
  return (
    <AudioSlider
      {...props}
      label={label}
      value={audio.muted ? 0 : audio.volume}
      min={0}
      max={1}
      step={step}
      disabled={disabled || !audio.src}
      format={(value) => `${Math.round(value * 100)} percent`}
      onValueChange={(value, details) => {
        onValueChange?.(value, details);
        if (!details.canceled) audio.changeVolume(value);
      }}
    />
  );
}
function AudioPlayerSpeed({
  rates = [0.75, 1, 1.25, 1.5, 2],
  custom = true,
  ...props
}: Omit<ComponentProps<typeof DropdownMenuTrigger>, 'onClick' | 'children'> & {
  rates?: readonly number[];
  custom?: boolean;
}) {
  const audio = useAudioPlayer();
  const customId = useId();
  const options = [...new Set(rates)].filter(
    (rate) => Number.isFinite(rate) && rate >= 0.25 && rate <= 4,
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        variant="ghost"
        {...props}
        disabled={props.disabled || !audio.src || (!options.length && !custom)}
        aria-label={`Playback speed: ${audio.rate} times`}
      >
        {audio.rate}×
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" mobileTitle="Playback speed">
        <DropdownMenuRadioGroup
          value={String(audio.rate)}
          onValueChange={(value) => audio.changeRate(Number(value))}
          aria-label="Playback speed"
        >
          {options.map((rate) => (
            <DropdownMenuRadioItem key={rate} value={String(rate)}>
              {rate}×
              <DropdownMenuItemIndicator />
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        {custom && (
          <form
            className="flex items-end gap-2 p-2"
            onSubmit={(event) => {
              event.preventDefault();
              const value = Number(new FormData(event.currentTarget).get('rate'));
              if (Number.isFinite(value) && value >= 0.25 && value <= 4) audio.changeRate(value);
            }}
          >
            <Label
              htmlFor={customId}
              className="flex min-w-0 flex-1 flex-col gap-1 text-xs text-muted-foreground"
            >
              Custom speed
              <Input
                id={customId}
                key={audio.rate}
                name="rate"
                type="number"
                size="sm"
                min={0.25}
                max={4}
                step={0.05}
                required
                defaultValue={String(audio.rate)}
                onKeyDown={(event) => event.stopPropagation()}
                className="w-full"
              />
            </Label>
            <Button type="submit" size="sm">
              Set
            </Button>
          </form>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
const audioStatusLabels: Record<Exclude<AudioPlayerPlaybackStatus, 'error'>, string> = {
  empty: 'No audio selected.',
  idle: 'Ready to load audio.',
  loading: 'Loading audio…',
  starting: 'Starting playback…',
  ready: 'Ready to play.',
  playing: 'Playing.',
  buffering: 'Buffering…',
  seeking: 'Seeking…',
  paused: 'Paused.',
  stopped: 'Stopped.',
  ended: 'Playback finished.',
};
type AudioPlayerStatusProps = Omit<ComponentProps<'p'>, 'children'> & {
  children?:
    | ReactNode
    | ((state: { status: AudioPlayerPlaybackStatus; error: string }) => ReactNode);
};
function AudioPlayerStatus({ className, children, ...props }: AudioPlayerStatusProps) {
  const audio = useAudioPlayer();
  return (
    <p
      role="status"
      aria-live="polite"
      {...props}
      data-slot="audio-player-status"
      data-state={audio.status}
      className={cn(
        'text-xs leading-relaxed text-muted-foreground empty:sr-only',
        audio.error && 'text-destructive',
        className,
      )}
    >
      {typeof children === 'function'
        ? children({ status: audio.status, error: audio.error })
        : (children ?? (audio.status === 'error' ? audio.error : audioStatusLabels[audio.status]))}
    </p>
  );
}

function AudioPlayerRepeat({ children, onClick, disabled, ...props }: ButtonProps) {
  const audio = useAudioPlayer();
  return (
    <Button
      variant={audio.loop ? 'secondary' : 'ghost'}
      size="icon-md"
      aria-label="Repeat audio"
      aria-pressed={audio.loop}
      {...props}
      disabled={disabled || !audio.src}
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented) audio.changeLoop(!audio.loop);
        return result;
      }}
    >
      {children ?? <Repeat aria-hidden="true" />}
    </Button>
  );
}

function AudioPlayerRestart({ children, onClick, disabled, ...props }: ButtonProps) {
  const audio = useAudioPlayer();
  return (
    <Button
      variant="ghost"
      size="icon-md"
      aria-label="Restart audio"
      {...props}
      disabled={disabled || !audio.canSeek || audio.duration === Infinity}
      onClick={(event, details) => {
        const result = onClick?.(event, details);
        if (!event.defaultPrevented) {
          audio.seek(0);
          void audio.play();
        }
        return result;
      }}
    >
      {children ?? <RotateCcw aria-hidden="true" />}
    </Button>
  );
}

function AudioPlayerDownload({
  className,
  children,
  download = '',
  ...props
}: ButtonProps & {
  download?: string;
}) {
  const { src } = useAudioPlayer();
  return (
    <Button
      variant="ghost"
      size="icon-md"
      aria-label="Download audio"
      {...props}
      disabled={!src}
      render={<a href={src || undefined} download={download} aria-label="Download audio" />}
      data-slot="audio-player-download"
      className={className}
    >
      {children ?? (
        <>
          <Download aria-hidden="true" className="size-4" /> Download
        </>
      )}
    </Button>
  );
}

/** Absolute sample peaks across channels; opposite-phase stereo cannot cancel. */
function createAudioPeaks(
  buffer: Pick<AudioBuffer, 'length' | 'numberOfChannels' | 'getChannelData'>,
  count = 240,
): number[] {
  const buckets = Math.floor(bounded(count, 1, 2048, 240));
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, index) =>
    buffer.getChannelData(index),
  );
  return Array.from({ length: buckets }, (_, index) => {
    const start = Math.floor((index * buffer.length) / buckets);
    const end = Math.min(
      buffer.length,
      Math.max(start + 1, Math.floor(((index + 1) * buffer.length) / buckets)),
    );
    let peak = 0;
    for (const channel of channels)
      for (let sample = start; sample < end; sample++) {
        const value = Math.abs(channel[sample]);
        if (Number.isFinite(value)) peak = Math.max(peak, value);
      }
    return Math.min(1, peak);
  });
}

type WaveAnalysis = {
  promise: Promise<readonly number[]>;
  controller: AbortController;
  users: number;
  ready: boolean;
};
const waveAnalysis = new Map<string, WaveAnalysis>();
async function decodeWave(src: string, credentials: RequestCredentials, signal: AbortSignal) {
  const response = await fetch(src, { credentials, signal });
  const limit = 20 * 1024 * 1024;
  if (!response.ok || Number(response.headers.get('content-length')) > limit) {
    await response.body?.cancel();
    throw new Error('Waveform unavailable');
  }
  const reader = response.body?.getReader();
  if (!reader) throw new Error('Streaming waveform analysis unavailable');
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > limit) {
        await reader.cancel();
        throw new Error('Use precomputed peaks for large audio');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  if (signal.aborted) throw new Error('Analysis cancelled');
  const context = new OfflineAudioContext(1, 1, 48000);
  const buffer = await context.decodeAudioData(bytes.buffer);
  if (signal.aborted) throw new Error('Analysis cancelled');
  return createAudioPeaks(buffer, 1024);
}

function useAudioPeaks(src: string, credentials: RequestCredentials, supplied?: readonly number[]) {
  const [result, setResult] = useState<{
    key: string;
    peaks: readonly number[];
    failed: boolean;
  }>();
  const key = JSON.stringify([src, credentials]);
  useEffect(() => {
    if (supplied !== undefined || !src) return;
    let entry = waveAnalysis.get(key);
    if (!entry) {
      const controller = new AbortController();
      entry = {
        controller,
        users: 0,
        ready: false,
        promise: decodeWave(src, credentials, controller.signal),
      };
      waveAnalysis.set(key, entry);
    }
    const current = entry;
    current.users++;
    let mounted = true;
    void current.promise.then(
      (peaks) => {
        current.ready = true;
        // Retain at most four idle decoded envelopes, never full decoded audio buffers.
        for (const [cachedKey, cached] of waveAnalysis) {
          if (waveAnalysis.size <= 4) break;
          if (cached.users === 0 && cached.ready) waveAnalysis.delete(cachedKey);
        }
        if (mounted) setResult({ key, peaks, failed: false });
      },
      () => {
        if (waveAnalysis.get(key) === current) waveAnalysis.delete(key);
        if (mounted) setResult({ key, peaks: [], failed: true });
      },
    );
    return () => {
      mounted = false;
      current.users--;
      if (current.ready && !current.users && waveAnalysis.size > 4) waveAnalysis.delete(key);
      if (!current.users && !current.ready) {
        current.controller.abort();
        if (waveAnalysis.get(key) === current) waveAnalysis.delete(key);
      }
    };
  }, [src, credentials, supplied, key]);
  return supplied !== undefined
    ? { peaks: supplied, failed: !supplied.length }
    : result?.key === key
      ? result
      : { peaks: [], failed: !src };
}

function AudioPlayerWaveSeek({
  variant,
  peaks,
  disabled,
  step = 0.1,
  onValueChange,
  className,
  'aria-label': label = 'Playback position',
  ...props
}: AudioSliderProps & { variant: 'wave' | 'wave-filled'; peaks?: readonly number[] }) {
  const audio = useAudioPlayer();
  const { time, seekable } = useAudioPlayerProgress();
  const { min, max } = seekBounds(audio.duration, seekable);
  const id = useId();
  const analysis = useAudioPeaks(
    audio.src,
    audio.media.current?.crossOrigin === 'use-credentials' ? 'include' : 'same-origin',
    peaks,
  );
  const geometry = useMemo(() => {
    if (!analysis.peaks.length) return null;
    const count = variant === 'wave' ? 96 : 240;
    const heights = Array.from({ length: count }, (_, index) => {
      const start = Math.floor((index * analysis.peaks.length) / count);
      const end = Math.min(
        analysis.peaks.length,
        Math.max(start + 1, Math.floor(((index + 1) * analysis.peaks.length) / count)),
      );
      let peak = 0;
      for (let point = start; point < end; point++)
        peak = Math.max(peak, bounded(analysis.peaks[point], 0, 1, 0));
      return peak * 30;
    });
    if (variant === 'wave-filled') {
      const top = heights
        .map((height, index) => `L${(index / (count - 1)) * 478} ${32 - height}`)
        .join(' ');
      const bottom = heights
        .map((_, index) => {
          const point = count - 1 - index;
          return `L${(point / (count - 1)) * 478} ${32 + heights[point]}`;
        })
        .join(' ');
      return <path d={`M0 32 ${top} ${bottom} Z`} />;
    }
    return heights.map((height, index) => (
      <rect
        // biome-ignore lint/suspicious/noArrayIndexKey: Fixed time buckets do not reorder.
        key={index}
        x={index * 5}
        y={32 - Math.max(0.25, height)}
        width={3}
        height={Math.max(0.5, height * 2)}
        rx={1.5}
        ry={1.5}
      />
    ));
  }, [analysis.peaks, variant]);
  const viewWidth = 478;
  const progress = max > min ? bounded((time - min) / (max - min), 0, 1, 0) : 0;
  return (
    <Slider<number>
      {...props}
      value={Math.max(min, Math.min(time, max))}
      min={min}
      max={max > min ? max : min + 1}
      step={step}
      orientation="horizontal"
      disabled={disabled || !audio.canSeek}
      format={(value) => `${formatAudioTime(value)} of ${formatAudioTime(audio.duration)}`}
      data-variant={variant}
      data-playback-smoothing={audio.playing && !audio.seeking && !audio.buffering}
      data-analysis={analysis.peaks.length ? 'ready' : analysis.failed ? 'unavailable' : 'loading'}
      className={
        typeof className === 'function'
          ? (state) =>
              cn(
                'h-[var(--audio-waveform-height,4rem)] min-h-10 min-w-0 w-full text-foreground [&[data-playback-smoothing=true]:not([data-dragging])_[data-wave-progress]]:duration-250',
                className(state),
              )
          : cn(
              'h-[var(--audio-waveform-height,4rem)] min-h-10 min-w-0 w-full text-foreground [&[data-playback-smoothing=true]:not([data-dragging])_[data-wave-progress]]:duration-250',
              className,
            )
      }
      onValueChange={(value, details) => {
        onValueChange?.(value, details);
        if (!details.canceled) audio.seek(value);
      }}
    >
      <SliderControl className="relative flex h-full min-h-10 w-full touch-none items-center select-none data-disabled:opacity-50">
        <SliderTrack className="relative flex h-full w-full items-center">
          {
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${viewWidth} 64`}
              preserveAspectRatio="none"
              className="pointer-events-none block size-full overflow-visible rtl:-scale-x-100"
            >
              <defs>
                <g id={`${id}-bars`}>{geometry}</g>
                <clipPath id={`${id}-played`}>
                  <rect
                    data-wave-progress=""
                    className="transition-[width] duration-0 ease-linear motion-reduce:transition-none"
                    x="0"
                    y="0"
                    width={viewWidth * progress}
                    height="64"
                  />
                </clipPath>
              </defs>
              <line
                x1="0"
                x2={viewWidth}
                y1="32"
                y2="32"
                stroke="var(--audio-waveform-unplayed,var(--muted-foreground))"
                strokeWidth="1.5"
                strokeDasharray={variant === 'wave-filled' ? undefined : '0.1 5'}
                strokeLinecap="round"
                opacity="0.35"
              />
              {variant === 'wave-filled' && (
                <use
                  href={`#${id}-bars`}
                  className="fill-[var(--audio-waveform-unplayed,var(--muted-foreground))] opacity-40"
                />
              )}
              <use href={`#${id}-bars`} clipPath={`url(#${id}-played)`} className="fill-current" />
            </svg>
          }
          {!analysis.peaks.length && (
            <span
              role="status"
              className="absolute inset-x-0 text-center text-xs text-muted-foreground"
            >
              {analysis.failed ? 'Waveform unavailable' : 'Preparing waveform…'}
            </span>
          )}
        </SliderTrack>
        <SliderThumb
          data-wave-progress=""
          aria-label={label}
          className={cn(
            'absolute block h-full w-0.5 rounded-lg bg-[var(--audio-waveform-playhead,var(--primary))] transition-[inset-inline-start] duration-0 ease-linear motion-reduce:transition-none after:absolute after:-inset-x-3 after:inset-y-0',
            focusRing,
          )}
        />
      </SliderControl>
    </Slider>
  );
}

/** Decorative playback feedback. No capture, decoding, or signal analysis. */
function AudioPlayerVisualizer({ className, ...props }: ComponentProps<'div'>) {
  const { playing, buffering, seeking } = useAudioPlayer();
  const active = playing && !buffering && !seeking;
  return (
    <div
      {...props}
      aria-hidden="true"
      data-slot="audio-player-visualizer"
      data-active={active || undefined}
      className={cn('inline-flex h-8 items-center text-primary', className)}
    >
      <style>{'@keyframes audio-wave{from{transform:scaleY(.65)}to{transform:scaleY(1)}}'}</style>
      <svg aria-hidden="true" viewBox="0 0 50 38.05" className="h-full w-auto" focusable="false">
        {[8, 20, 38, 18, 8, 18, 38, 20, 8].map((height, index) => (
          <path
            // biome-ignore lint/suspicious/noArrayIndexKey: Fixed SVG lines never reorder.
            key={index}
            d={`M${index * 6 + 1} ${(38 - height) / 2 + 1}v${height - 2}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="origin-center [transform-box:fill-box] animate-[audio-wave_800ms_ease-in-out_infinite_alternate] motion-reduce:animate-none"
            style={{
              animationDelay: `${index * -110}ms`,
              animationPlayState: active ? 'running' : 'paused',
            }}
          />
        ))}
      </svg>
    </div>
  );
}

type AudioPlayerCue = Readonly<{ start: number; end: number; text: string }>;

function validAudioCue(start: number, end: number) {
  return Number.isFinite(start) && start >= 0 && Number.isFinite(end) && end > start;
}

/** Consumer-composed transcript. Ordinary list semantics and tab navigation are preserved. */
function AudioPlayerTranscript({ className, ...props }: ComponentProps<'ol'>) {
  return (
    <ol
      aria-label="Transcript"
      {...props}
      data-slot="audio-player-transcript"
      className={cn(
        'scroll-fade flex max-h-64 flex-col gap-1 overflow-y-auto overscroll-contain',
        className,
      )}
    />
  );
}

type AudioPlayerTranscriptCueProps = ButtonProps & {
  start: number;
  end: number;
};

/** Seeking preserves paused/playing intent; it does not automatically start playback. */
function AudioPlayerTranscriptCue({
  start,
  end,
  children,
  className,
  disabled,
  onClick,
  ...props
}: AudioPlayerTranscriptCueProps) {
  const audio = useAudioPlayer();
  const valid =
    validAudioCue(start, end) &&
    (!Number.isFinite(audio.duration) || audio.duration <= 0 || start < audio.duration);
  const current = useAudioTimeSelection((time) => valid && time >= start && time < end);
  return (
    <li data-slot="audio-player-transcript-cue" data-current={current || undefined}>
      <Button
        {...props}
        variant="ghost"
        type="button"
        aria-current={current ? 'time' : undefined}
        disabled={disabled || !valid || !audio.canSeek}
        onClick={(event, details) => {
          onClick?.(event, details);
          if (!event.defaultPrevented && valid) audio.seek(start);
        }}
        className={cn(
          'h-auto min-h-9 w-full items-start justify-start gap-3 px-3 py-2 text-start text-sm font-normal aria-[current=time]:bg-accent aria-[current=time]:text-accent-foreground focus-visible:ring-inset',
          className,
        )}
      >
        <span className="shrink-0 pt-0.5 text-xs tabular-nums text-muted-foreground">
          {formatAudioTime(start)}
        </span>
        <span dir="auto" className="min-w-0 whitespace-pre-wrap break-words leading-relaxed">
          {children}
        </span>
      </Button>
    </li>
  );
}

type AudioPlayerCaptionsProps = Omit<
  ComponentProps<'p'>,
  'children' | 'dangerouslySetInnerHTML'
> & {
  cues: readonly AudioPlayerCue[];
};

/** Visual captions; avoid live announcements that interrupt a screen reader on every cue. */
function AudioPlayerCaptions({ cues, className, ...props }: AudioPlayerCaptionsProps) {
  const text = useAudioTimeSelection(
    (time) =>
      cues.find(
        (entry) =>
          validAudioCue(entry.start, entry.end) &&
          typeof entry.text === 'string' &&
          entry.text.trim().length > 0 &&
          time >= entry.start &&
          time < entry.end,
      )?.text ?? '',
  );
  return (
    <p
      aria-live="off"
      dir="auto"
      {...props}
      data-slot="audio-player-captions"
      className={cn('min-h-12 text-center text-sm leading-relaxed text-foreground', className)}
    >
      {text}
    </p>
  );
}

function AudioPlayerPrevious({ children, ...props }: ButtonProps) {
  return (
    <Button variant="ghost" size="icon-md" aria-label="Previous track" {...props}>
      {children ?? <SkipBack aria-hidden="true" />}
    </Button>
  );
}
function AudioPlayerNext({ children, ...props }: ButtonProps) {
  return (
    <Button variant="ghost" size="icon-md" aria-label="Next track" {...props}>
      {children ?? <SkipForward aria-hidden="true" />}
    </Button>
  );
}
function AudioPlayerShuffle({
  active = false,
  children,
  ...props
}: ButtonProps & { active?: boolean }) {
  return (
    <Button
      variant={active ? 'secondary' : 'ghost'}
      size="icon-md"
      aria-label="Shuffle"
      {...props}
      aria-pressed={active}
    >
      {children ?? <Shuffle aria-hidden="true" />}
    </Button>
  );
}
function AudioPlayerQueue({ className, ...props }: ComponentProps<'ol'>) {
  return (
    <ol
      aria-label="Playback queue"
      {...props}
      data-slot="audio-player-queue"
      className={cn(
        'scroll-fade flex max-h-72 flex-col gap-1 overflow-y-auto overscroll-contain',
        className,
      )}
    />
  );
}
function AudioPlayerQueueItem({
  current = false,
  className,
  ...props
}: ComponentProps<'li'> & { current?: boolean }) {
  return (
    <li
      {...props}
      aria-current={current ? 'true' : undefined}
      data-slot="audio-player-queue-item"
      className={cn(
        `flex min-w-0 items-center gap-2 ${concentricRadius} p-1 aria-current:bg-accent`,
        className,
      )}
    />
  );
}
function AudioPlayerQueueSelect({ className, ...props }: ButtonProps) {
  return (
    <Button
      {...props}
      variant="ghost"
      type="button"
      data-slot="audio-player-queue-select"
      className={cn(
        `h-auto min-h-9 min-w-0 flex-1 justify-start ${concentricRadius} px-2 py-2 text-start text-sm font-normal break-words focus-visible:ring-inset`,
        className,
      )}
    />
  );
}
function AudioPlayerQueueMove({
  direction,
  children,
  ...props
}: ButtonProps & { direction: 'up' | 'down' }) {
  return (
    <Button variant="ghost" size="icon-md" aria-label={`Move track ${direction}`} {...props}>
      {children ??
        (direction === 'up' ? (
          <ChevronUp aria-hidden="true" />
        ) : (
          <ChevronDown aria-hidden="true" />
        ))}
    </Button>
  );
}
function AudioPlayerQueueRemove({ children, ...props }: ButtonProps) {
  return (
    <Button variant="ghost" size="icon-md" aria-label="Remove track" {...props}>
      {children ?? <Trash2 aria-hidden="true" />}
    </Button>
  );
}

type AudioPlayerMediaSessionProps = MediaMetadataInit & {
  enabled?: boolean;
  onPrevious?: () => void;
  onNext?: () => void;
};
let mediaSessionOwner: symbol | undefined;

/** One document-wide owner. The most recently playing opted-in player wins. */
function AudioPlayerMediaSession({ enabled = true, ...props }: AudioPlayerMediaSessionProps) {
  const audio = useAudioPlayer();
  const artworkKey = JSON.stringify(props.artwork ?? []);
  const current = useEffectEvent(() => ({ audio, props }));
  // biome-ignore lint/correctness/useExhaustiveDependencies: Metadata and action availability must refresh the document-wide session on track changes.
  useEffect(() => {
    if (!enabled || typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    const element = audio.media.current;
    if (!element) return;
    const session = navigator.mediaSession;
    const token = Symbol('audio-player-session');
    const actions: MediaSessionAction[] = [
      'play',
      'pause',
      'stop',
      'seekbackward',
      'seekforward',
      'seekto',
      'previoustrack',
      'nexttrack',
    ];
    const setAction = (action: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
      try {
        session.setActionHandler(action, handler);
      } catch {
        /* Unsupported individual action. */
      }
    };
    const update = () => {
      if (mediaSessionOwner !== token) return;
      session.playbackState = element.ended ? 'none' : element.paused ? 'paused' : 'playing';
      try {
        if (Number.isFinite(element.duration) && element.duration > 0 && element.playbackRate > 0)
          session.setPositionState?.({
            duration: element.duration,
            playbackRate: element.playbackRate,
            position: Math.max(0, Math.min(element.currentTime, element.duration)),
          });
        else session.setPositionState?.();
      } catch {
        /* Partial platform implementation. */
      }
    };
    const claim = () => {
      mediaSessionOwner = token;
      const { props: info } = current();
      if (typeof MediaMetadata !== 'undefined') {
        try {
          session.metadata = new MediaMetadata({
            title: info.title,
            artist: info.artist,
            album: info.album,
            artwork: info.artwork,
          });
        } catch {
          session.metadata = null;
        }
      }
      setAction('play', () => {
        void current().audio.play();
      });
      setAction('pause', () => current().audio.pause());
      setAction('stop', () => current().audio.stop());
      setAction('seekbackward', (details) =>
        current().audio.seek(element.currentTime - (details.seekOffset ?? 10)),
      );
      setAction('seekforward', (details) =>
        current().audio.seek(element.currentTime + (details.seekOffset ?? 10)),
      );
      setAction('seekto', (details) => {
        if (details.seekTime !== undefined) current().audio.seek(details.seekTime);
      });
      setAction('previoustrack', info.onPrevious ? () => current().props.onPrevious?.() : null);
      setAction('nexttrack', info.onNext ? () => current().props.onNext?.() : null);
      update();
    };
    const events = [
      'timeupdate',
      'durationchange',
      'ratechange',
      'pause',
      'ended',
      'loadedmetadata',
    ] as const;
    const subscriptions = new AbortController();
    const listenerOptions = { signal: subscriptions.signal };
    element.addEventListener('playing', claim, listenerOptions);
    for (const event of events) element.addEventListener(event, update, listenerOptions);
    if (!mediaSessionOwner || !element.paused) claim();
    return () => {
      subscriptions.abort();
      if (mediaSessionOwner !== token) return;
      mediaSessionOwner = undefined;
      for (const action of actions) setAction(action, null);
      session.metadata = null;
      session.playbackState = 'none';
      try {
        session.setPositionState?.();
      } catch {
        /* Unsupported position state. */
      }
    };
  }, [
    enabled,
    audio.media,
    audio.src,
    props.title,
    props.artist,
    props.album,
    artworkKey,
    props.onPrevious,
    props.onNext,
  ]);
  return null;
}

type AudioPlayerSleepTimerProps = Omit<
  ComponentProps<typeof DropdownMenuTrigger>,
  'children' | 'onClick'
> & {
  minutes?: readonly number[];
  onExpire?: () => void;
};
/** Wall-clock timer; continues counting while playback is paused. */
function AudioPlayerSleepTimer({
  minutes = [5, 15, 30, 60],
  onExpire,
  ...props
}: AudioPlayerSleepTimerProps) {
  const audio = useAudioPlayer();
  const handlers = useContext(AudioEndContext);
  const [selection, setSelection] = useState<{ src: string; mode: number | 'end' }>();
  const mode = selection?.src === audio.src ? selection.mode : undefined;
  const expire = useEffectEvent(() => {
    audio.pause();
    setSelection(undefined);
    onExpire?.();
  });
  useEffect(() => {
    if (mode === undefined) return;
    if (typeof mode === 'number') {
      const timeout = window.setTimeout(expire, mode * 60_000);
      return () => window.clearTimeout(timeout);
    }
    const end = (event: SyntheticEvent<HTMLAudioElement>) => {
      event.preventDefault();
      expire();
    };
    handlers?.current.add(end);
    return () => {
      handlers?.current.delete(end);
    };
  }, [mode, handlers]);
  useEffect(() => {
    if (mode === 'end' && audio.loop) audio.changeLoop(false);
  }, [mode, audio.loop, audio.changeLoop]);
  const options = [...new Set(minutes)].filter(
    (value) => Number.isFinite(value) && value > 0 && value <= 1440,
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        variant={mode === undefined ? 'ghost' : 'secondary'}
        {...props}
        disabled={props.disabled || !audio.src}
        aria-label={`Sleep timer: ${mode === undefined ? 'off' : mode === 'end' ? 'end of track' : `${mode} minutes`}`}
      >
        <Clock aria-hidden="true" />{' '}
        {mode === undefined ? 'Sleep timer' : mode === 'end' ? 'End of track' : `${mode} min`}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" mobileTitle="Sleep timer">
        <DropdownMenuRadioGroup
          value={String(mode ?? 'off')}
          onValueChange={(value) =>
            setSelection(
              value === 'off'
                ? undefined
                : { src: audio.src, mode: value === 'end' ? 'end' : Number(value) },
            )
          }
          aria-label="Sleep timer"
        >
          <DropdownMenuRadioItem value="off">
            Off
            <DropdownMenuItemIndicator />
          </DropdownMenuRadioItem>
          {options.map((value) => (
            <DropdownMenuRadioItem key={value} value={String(value)}>
              {value} minutes
              <DropdownMenuItemIndicator />
            </DropdownMenuRadioItem>
          ))}
          <DropdownMenuRadioItem value="end">
            End of current track
            <DropdownMenuItemIndicator />
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type AudioPlayerLoopSegmentProps = Omit<ButtonProps, 'onClick'> & {
  start: number;
  end: number;
  active: boolean;
  onActiveChange: (active: boolean) => void;
};
/** Controlled A–B repeat. Native events drive boundaries; no polling or animation timers. */
function AudioPlayerLoopSegment({
  start,
  end,
  active,
  onActiveChange,
  children,
  disabled,
  ...props
}: AudioPlayerLoopSegmentProps) {
  const audio = useAudioPlayer();
  const handlers = useContext(AudioEndContext);
  const valid =
    validAudioCue(start, end) && Number.isFinite(audio.duration) && end <= audio.duration;
  // biome-ignore lint/correctness/useExhaustiveDependencies: Rebind loop boundaries when the same media element changes source.
  useEffect(() => {
    const element = audio.media.current;
    if (!active || disabled || !valid || !element || !audio.canSeek) return;
    const constrain = () => {
      if (element.seeking) return;
      // Never repeatedly seek an A point that the native seekable window cannot reach.
      if (
        element.seekable.length &&
        !Array.from({ length: element.seekable.length }, (_, index) => index).some(
          (index) => start >= element.seekable.start(index) && start <= element.seekable.end(index),
        )
      )
        return;
      if (!element.paused && (element.currentTime >= end || element.currentTime < start))
        audio.seek(start);
    };
    const repeat = (event: SyntheticEvent<HTMLAudioElement>) => {
      if (event.defaultPrevented) return;
      event.preventDefault();
      audio.seek(start);
      void audio.play();
    };
    element.addEventListener('timeupdate', constrain);
    element.addEventListener('playing', constrain);
    element.addEventListener('seeked', constrain);
    handlers?.current.add(repeat);
    constrain();
    return () => {
      element.removeEventListener('timeupdate', constrain);
      element.removeEventListener('playing', constrain);
      element.removeEventListener('seeked', constrain);
      handlers?.current.delete(repeat);
    };
  }, [
    active,
    disabled,
    valid,
    start,
    end,
    audio.media,
    audio.src,
    audio.canSeek,
    audio.seek,
    audio.play,
    handlers,
  ]);
  return (
    <Button
      variant={active ? 'secondary' : 'ghost'}
      aria-label={`Loop segment from ${formatAudioTime(start)} to ${formatAudioTime(end)}`}
      {...props}
      aria-pressed={active}
      disabled={disabled || !valid || !audio.canSeek}
      onClick={() => onActiveChange(!active)}
    >
      {children ?? (
        <>
          <Repeat aria-hidden="true" /> A–B loop
        </>
      )}
    </Button>
  );
}

export {
  AudioPlayer,
  AudioPlayerArtwork,
  AudioPlayerCaptions,
  AudioPlayerControls,
  type AudioPlayerCue,
  AudioPlayerDescription,
  AudioPlayerDownload,
  AudioPlayerFooter,
  AudioPlayerHeader,
  AudioPlayerLoopSegment,
  AudioPlayerMediaSession,
  AudioPlayerMute,
  AudioPlayerNext,
  AudioPlayerPlay,
  type AudioPlayerPlaybackStatus,
  AudioPlayerPrevious,
  AudioPlayerQueue,
  AudioPlayerQueueItem,
  AudioPlayerQueueMove,
  AudioPlayerQueueRemove,
  AudioPlayerQueueSelect,
  type AudioPlayerRange,
  AudioPlayerRepeat,
  AudioPlayerRestart,
  AudioPlayerSeek,
  AudioPlayerShuffle,
  AudioPlayerSkip,
  AudioPlayerSleepTimer,
  AudioPlayerSpeed,
  AudioPlayerStatus,
  AudioPlayerTime,
  AudioPlayerTitle,
  AudioPlayerTranscript,
  AudioPlayerTranscriptCue,
  AudioPlayerVisualizer,
  AudioPlayerVolume,
  createAudioPeaks,
  formatAudioTime,
  getAudioPlayerStatus,
  useAudioPlayer,
  useAudioPlayerProgress,
};
