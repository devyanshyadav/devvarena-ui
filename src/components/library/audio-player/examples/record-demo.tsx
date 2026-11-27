'use client';

import { type CSSProperties, type PointerEvent, useRef, useState } from 'react';
import {
  AudioPlayer,
  AudioPlayerArtwork,
  AudioPlayerControls,
  AudioPlayerDescription,
  AudioPlayerLoopSegment,
  AudioPlayerMute,
  AudioPlayerNext,
  AudioPlayerPlay,
  AudioPlayerPrevious,
  AudioPlayerSeek,
  AudioPlayerShuffle,
  AudioPlayerStatus,
  AudioPlayerTime,
  AudioPlayerTitle,
  AudioPlayerVisualizer,
  AudioPlayerVolume,
  formatAudioTime,
  useAudioPlayer,
  useAudioPlayerProgress,
} from '@/components/library/audio-player';

import { Button } from '@/components/library/button';
import { RepeatIcon } from '@/components/library/soft-icons';

const tracks = [
  {
    title: 'Chill Out',
    artist: 'sub_clair',
    accent: '#2563eb',
    src: 'https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602843/sub_clair-chill-out-622413_mswmbq.mp3',
  },
  {
    title: 'Inspiring Cinematic Ambient',
    artist: 'Lexin Music',
    accent: '#9333ea',
    src: 'https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602826/lexin_music-inspiring-cinematic-ambient-116199_eumels.mp3',
  },
  {
    title: 'Relaxing',
    artist: 'Music for Videos',
    accent: '#0d9488',
    src: 'https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602803/music_for_videos-relaxing-145038_hxe1ba.mp3',
  },
  {
    title: 'Toward the Dream',
    artist: 'Grand Project',
    accent: '#ea580c',
    src: 'https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602774/grand_project-toward-the-dream-uplifting-orchestral-adventure-full-2m52s-628698_j3fe2b.mp3',
  },
];

const skipSeconds = 10;
const detentDegrees = 30;

function RecordDisc({ accent, index }: { accent: string; index: number }) {
  const audio = useAudioPlayer();
  const { time } = useAudioPlayerProgress();
  const surface = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; angle: number | undefined; remainder: number } | null>(null);
  const rotation = useRef(0);
  const available = audio.canSeek && Number.isFinite(audio.duration) && audio.duration > 0;
  const angleAt = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    if (Math.hypot(x, y) < box.width * 0.15) return undefined;
    return (Math.atan2(y, x) * 180) / Math.PI;
  };
  const finish = (event: PointerEvent<HTMLDivElement>) => {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    delete event.currentTarget.dataset.dragging;
    surface.current?.style.removeProperty('--disc-turn');
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  };
  return (
    <AudioPlayerArtwork className="relative size-24 overflow-visible rounded-full border-0 bg-transparent shadow-none md:size-40">
      <div
        role="slider"
        tabIndex={available ? 0 : -1}
        aria-label="Rotate disc to seek"
        aria-disabled={!available}
        aria-valuemin={0}
        aria-valuemax={available ? audio.duration : 1}
        aria-valuenow={available ? Math.min(time, audio.duration) : 0}
        aria-valuetext={`${formatAudioTime(time)}. Each detent skips ${skipSeconds} seconds.`}
        className="absolute -inset-4 touch-none select-none rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/25 aria-disabled:cursor-default cursor-grab data-dragging:cursor-grabbing [&[data-dragging]_[data-record-surface]]:duration-0"
        onPointerDown={(event) => {
          if (!available || !event.isPrimary || event.button !== 0) return;
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.dataset.dragging = '';
          rotation.current =
            ((audio.media.current?.currentTime ?? time) / skipSeconds) * detentDegrees;
          gesture.current = { id: event.pointerId, angle: angleAt(event), remainder: 0 };
        }}
        onPointerMove={(event) => {
          const current = gesture.current;
          if (!current || current.id !== event.pointerId) return;
          const angle = angleAt(event);
          if (angle === undefined || current.angle === undefined) {
            current.angle = angle;
            return;
          }
          const delta = ((angle - current.angle + 540) % 360) - 180;
          current.angle = angle;
          current.remainder += delta;
          rotation.current += delta;
          surface.current?.style.setProperty('--disc-turn', `${rotation.current}deg`);
          const steps = Math.trunc(current.remainder / detentDegrees);
          if (steps) {
            current.remainder -= steps * detentDegrees;
            audio.seek((audio.media.current?.currentTime ?? time) + steps * skipSeconds);
          }
        }}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
        onKeyDown={(event) => {
          if (!available) return;
          const direction = ['ArrowRight', 'ArrowUp', 'PageUp'].includes(event.key)
            ? 1
            : ['ArrowLeft', 'ArrowDown', 'PageDown'].includes(event.key)
              ? -1
              : 0;
          if (direction) {
            event.preventDefault();
            audio.seek((audio.media.current?.currentTime ?? time) + direction * skipSeconds);
          } else if (event.key === 'Home' || event.key === 'End') {
            event.preventDefault();
            audio.seek(event.key === 'Home' ? 0 : audio.duration);
          }
        }}
      >
        <div
          ref={surface}
          data-record-surface=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full shadow-lg ring-1 ring-inset ring-white/15 transition-transform duration-250 ease-linear motion-reduce:transition-none"
          style={{
            transform: `rotate(calc(${index * 120}deg + var(--disc-turn,${(time / skipSeconds) * detentDegrees}deg)))`,
            backgroundColor: accent,
            backgroundImage: `radial-gradient(ellipse at 25% 18%,color-mix(in oklab,${accent} 40%,white),transparent 60%),radial-gradient(ellipse at 75% 85%,color-mix(in oklab,${accent} 40%,black),transparent 65%),linear-gradient(135deg,${accent},color-mix(in oklab,${accent} 70%,black))`,
          }}
        >
          <div className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle_at_center,transparent_0_3px,rgb(255_255_255/0.06)_3.5px_4px)]" />
          <div className="absolute start-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/20 bg-card" />
        </div>
      </div>
    </AudioPlayerArtwork>
  );
}

function RecordSegment() {
  const audio = useAudioPlayer();
  const [range, setRange] = useState<{
    src: string;
    start: number;
    end?: number;
    active: boolean;
  }>();
  const selected = range?.src === audio.src ? range : undefined;
  const available = audio.canSeek && Number.isFinite(audio.duration);
  return (
    <div className="flex shrink-0 items-center gap-0.5">
      {selected?.end !== undefined ? (
        <AudioPlayerLoopSegment
          size="icon-sm"
          variant={selected.active ? 'secondary' : 'ghost'}
          start={selected.start}
          end={selected.end}
          active={selected.active}
          title={`${formatAudioTime(selected.start)} – ${formatAudioTime(selected.end)}`}
          onActiveChange={(active) => setRange({ ...selected, active })}
        >
          <RepeatIcon aria-hidden="true" />
        </AudioPlayerLoopSegment>
      ) : (
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={!available}
          aria-label={selected ? 'Mark loop end after the start' : 'Mark loop start'}
          title={
            selected
              ? `A: ${formatAudioTime(selected.start)}. Mark a later position as B.`
              : 'Mark current position as A'
          }
          onClick={() => {
            const position = audio.media.current?.currentTime ?? 0;
            if (!selected) setRange({ src: audio.src, start: position, active: false });
            else if (position > selected.start + 0.25)
              setRange({ ...selected, end: position, active: true });
          }}
        >
          <RepeatIcon aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}

export function AudioPlayerRecordDemo() {
  const [index, setIndex] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const media = useRef<HTMLAudioElement>(null);
  const track = tracks[index];
  const choose = (
    next: number,
    continuePlaying = media.current ? !media.current.paused : false,
  ) => {
    if (next < 0 || next >= tracks.length || next === index) return;
    setAutoPlay(continuePlaying);
    setIndex(next);
  };
  const nextTrack = (continuePlaying = media.current ? !media.current.paused : false) => {
    const next = shuffle
      ? (index + 1 + Math.floor(Math.random() * (tracks.length - 1))) % tracks.length
      : index + 1;
    choose(next, continuePlaying);
  };
  return (
    <div className="w-full max-w-lg overflow-hidden px-2 py-8 sm:px-4">
      <AudioPlayer
        unstyled
        style={{ '--record-accent': track.accent } as CSSProperties}
        src={track.src}
        mediaRef={media}
        aria-labelledby="record-track-title"
        audioProps={{
          autoPlay,
          onEnded: (event) => {
            if (!event.defaultPrevented) nextTrack(true);
          },
        }}
        className="relative isolate grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4 p-1 text-card-foreground before:pointer-events-none before:absolute before:inset-y-0 before:start-12 before:end-0 before:-z-10 before:rounded-xl before:border before:border-border before:bg-card before:shadow-md md:grid-cols-[10rem_minmax(0,1fr)] md:gap-6 md:before:start-20"
      >
        <RecordDisc accent={track.accent} index={index} />
        <div className="min-w-0 py-4 pe-3 md:pe-5">
          <div className="flex items-start justify-between gap-2">
            <div
              key={track.src}
              className="flex min-w-0 flex-1 flex-col gap-1 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-right-2 motion-safe:blur-in-sm transition-none duration-300 ease-out motion-reduce:animate-none"
            >
              <AudioPlayerTitle
                id="record-track-title"
                title={track.title}
                className="truncate text-lg md:text-xl"
              >
                {track.title}
              </AudioPlayerTitle>
              <div className="flex min-w-0 items-center gap-2">
                <AudioPlayerDescription className="truncate text-sm">
                  {track.artist} · {index + 1} / {tracks.length}
                </AudioPlayerDescription>
                <AudioPlayerVisualizer className="h-5 shrink-0 text-[var(--record-accent)] opacity-70" />
              </div>
            </div>
            <div className="group/volume hover:bg-muted/50 rounded-md px-1 flex shrink-0 items-center">
              <AudioPlayerMute
                size="icon"
                className="text-muted-foreground"
                onPointerDown={(event) => {
                  if (event.pointerType === 'touch') event.currentTarget.focus();
                }}
              />
              <div className="invisible w-0 overflow-hidden opacity-0 transition-[width,opacity,visibility] duration-250 ease-out group-hover/volume:visible group-hover/volume:w-20 group-hover/volume:opacity-100 group-focus-within/volume:visible group-focus-within/volume:w-20 group-focus-within/volume:opacity-100 motion-reduce:transition-none">
                <div className="w-20 px-2">
                  <AudioPlayerVolume
                    aria-label="Playback volume"
                    className="[&_[data-slot=audio-player-slider-indicator]]:bg-[var(--record-accent)]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <AudioPlayerSeek className="my-1 mx-2 [&_[data-slot=audio-player-slider-track]]:h-1.5 [&_[data-slot=audio-player-slider-indicator]]:bg-[var(--record-accent)] [&_[data-slot=audio-player-slider-thumb]]:size-3 [&_[data-slot=audio-player-slider-thumb]]:bg-[var(--record-accent)] [&_[data-slot=audio-player-slider-thumb]]:opacity-0 [&_[data-slot=audio-player-slider-thumb]]:transition-[opacity,inset-inline-start,box-shadow] hover:[&_[data-slot=audio-player-slider-thumb]]:opacity-100 focus-within:[&_[data-slot=audio-player-slider-thumb]]:opacity-100 data-dragging:[&_[data-slot=audio-player-slider-thumb]]:opacity-100 [@media(hover:none)]:[&_[data-slot=audio-player-slider-thumb]]:opacity-100" />
            <span className="flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
              <AudioPlayerTime mode="remaining" title="Remaining time" />
              <span aria-hidden="true" className="opacity-50">
                /
              </span>
              <AudioPlayerTime mode="duration" title="Total duration" />
            </span>
          </div>
          <AudioPlayerControls className="flex-nowrap justify-between gap-1">
            <AudioPlayerShuffle
              size="icon-sm"
              active={shuffle}
              onClick={() => setShuffle((active) => !active)}
            />
            <div className="flex items-center gap-1 sm:gap-3">
              <AudioPlayerPrevious
                size="icon-sm"
                disabled={index === 0}
                onClick={() => choose(index - 1)}
              />

              <AudioPlayerPlay size="icon-sm" variant="ghost" className="[&_svg]:size-5" />

              <AudioPlayerNext
                size="icon-sm"
                disabled={!shuffle && index === tracks.length - 1}
                onClick={() => nextTrack()}
              />
            </div>
            <RecordSegment key={track.src} />
          </AudioPlayerControls>
        </div>
        <AudioPlayerStatus className="sr-only" />
      </AudioPlayer>
    </div>
  );
}
