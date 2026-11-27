type AudioPlayerRange = { start: number; end: number };

type MediaState = {
  loading: boolean;
  hasPlayed: boolean;
  stopped: boolean;
  playing: boolean;
  pending: boolean;
  buffering: boolean;
  seeking: boolean;
  ended: boolean;
  canSeek: boolean;
  duration: number;
  volume: number;
  muted: boolean;
  rate: number;
  loop: boolean;
  error: string;
};

type AudioPlayerPlaybackStatus =
  | 'empty'
  | 'idle'
  | 'loading'
  | 'starting'
  | 'ready'
  | 'playing'
  | 'buffering'
  | 'seeking'
  | 'paused'
  | 'stopped'
  | 'ended'
  | 'error';

function getAudioPlayerStatus(
  state: Pick<
    MediaState,
    | 'error'
    | 'pending'
    | 'loading'
    | 'buffering'
    | 'seeking'
    | 'ended'
    | 'playing'
    | 'stopped'
    | 'hasPlayed'
    | 'canSeek'
  >,
  src: string,
): AudioPlayerPlaybackStatus {
  if (state.error) return 'error';
  if (!src) return 'empty';
  if (state.pending) return 'starting';
  if (state.buffering) return 'buffering';
  if (state.seeking) return 'seeking';
  if (state.ended) return 'ended';
  if (state.playing) return 'playing';
  if (state.stopped) return 'stopped';
  if (state.loading) return 'loading';
  if (state.hasPlayed) return 'paused';
  return state.canSeek ? 'ready' : 'idle';
}

const initialState: MediaState = {
  loading: false,
  hasPlayed: false,
  stopped: false,
  playing: false,
  pending: false,
  buffering: false,
  seeking: false,
  ended: false,
  canSeek: false,
  duration: 0,
  volume: 1,
  muted: false,
  rate: 1,
  loop: false,
  error: '',
};

type ProgressState = {
  time: number;
  buffered: readonly AudioPlayerRange[];
  seekable: readonly AudioPlayerRange[];
};

const initialProgress: ProgressState = { time: 0, buffered: [], seekable: [] };

function createAudioClock() {
  let time = 0;
  const listeners = new Set<() => void>();
  return {
    read: () => time,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    update: (next: number) => {
      if (next === time) return;
      time = next;
      for (const listener of listeners) listener();
    },
  };
}

function readRanges(ranges: TimeRanges): AudioPlayerRange[] {
  const result: AudioPlayerRange[] = [];
  for (let index = 0; index < ranges.length; index++) {
    const start = ranges.start(index);
    const end = ranges.end(index);
    if (Number.isFinite(start) && Number.isFinite(end) && end > start) result.push({ start, end });
  }
  return result;
}

function sameRanges(a: readonly AudioPlayerRange[], b: readonly AudioPlayerRange[]) {
  return (
    a.length === b.length &&
    a.every((range, index) => range.start === b[index].start && range.end === b[index].end)
  );
}

function seekBounds(duration: number, ranges: readonly AudioPlayerRange[]) {
  if (ranges.length) return { min: ranges[0].start, max: ranges[ranges.length - 1].end };
  return { min: 0, max: Number.isFinite(duration) && duration > 0 ? duration : 0 };
}

function bounded(value: number, min: number, max: number, fallback: number) {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

/** Finite media time, without locale-dependent dates or a fabricated duration. */
function formatAudioTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '—:—';
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const rest = String(whole % 60).padStart(2, '0');
  return minutes >= 60
    ? `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}:${rest}`
    : `${minutes}:${rest}`;
}

export type { AudioPlayerPlaybackStatus, AudioPlayerRange, MediaState, ProgressState };
export {
  bounded,
  createAudioClock,
  formatAudioTime,
  getAudioPlayerStatus,
  initialProgress,
  initialState,
  readRanges,
  sameRanges,
  seekBounds,
};
