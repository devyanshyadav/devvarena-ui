'use client';

import { type RefObject, useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';

/** Conventional frequency regions for visual grouping, not a loudness/BPM measurement. */
const ACOUSTIC_ZONES = [
  { id: 'subBass', name: 'Sub-bass', minHz: 20, maxHz: 60, hue: 350 },
  { id: 'bass', name: 'Bass', minHz: 60, maxHz: 250, hue: 24 },
  { id: 'lowMids', name: 'Low mids', minHz: 250, maxHz: 500, hue: 48 },
  { id: 'midrange', name: 'Midrange', minHz: 500, maxHz: 2000, hue: 155 },
  { id: 'upperMids', name: 'Upper mids', minHz: 2000, maxHz: 4000, hue: 190 },
  { id: 'presence', name: 'Presence', minHz: 4000, maxHz: 6000, hue: 240 },
  { id: 'brilliance', name: 'Brilliance', minHz: 6000, maxHz: 20000, hue: 292 },
] as const;

function getAcousticZoneForHz(hz: number) {
  return ACOUSTIC_ZONES.find((zone) => hz <= zone.maxHz) ?? ACOUSTIC_ZONES[6];
}

function clamp(value: number, min: number, max: number, fallback: number) {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
}

/** Average normalized FFT magnitude for a band; bins above Nyquist contribute nothing. */
function getAudioBandEnergy(data: Uint8Array, sampleRate: number, low: number, high: number) {
  if (
    !data.length ||
    !Number.isFinite(sampleRate) ||
    sampleRate <= 0 ||
    !Number.isFinite(low) ||
    !Number.isFinite(high) ||
    high <= low
  )
    return 0;
  const nyquist = sampleRate / 2;
  const from = Math.max(0, (low / nyquist) * data.length);
  const to = Math.min(data.length, (high / nyquist) * data.length);
  if (from >= to) return 0;
  let sum = 0;
  for (let i = Math.floor(from); i < Math.ceil(to); i++) {
    sum += data[i] * (Math.min(i + 1, to) - Math.max(i, from));
  }
  return sum / ((to - from) * 255);
}

// A media element can only have one MediaElementSource. Keep its audible route intact
// when visualizers unmount; each subscriber owns only its separate analysis branch.
type MediaGraphRegistry = {
  elements: WeakMap<HTMLMediaElement, MediaElementAudioSourceNode>;
  context?: AudioContext;
};
// Fast Refresh can replace this module while retaining the actual audio element.
// Keep its irreversible source association across reloads and duplicate module copies.
const graphKey = Symbol.for('component-lib.audio-visualizer.media-graph.v1');
const graphScope = globalThis as typeof globalThis & {
  [key: symbol]: MediaGraphRegistry | undefined;
};
const mediaGraph = graphScope[graphKey] ?? { elements: new WeakMap() };
graphScope[graphKey] = mediaGraph;

type AudioAnalyzerOptions = {
  audioRef?: RefObject<HTMLMediaElement | null>;
  mediaStream?: MediaStream | null;
  analyserNode?: AnalyserNode | null;
  fftSize?: number;
  smoothing?: number;
  onError?: (message: string) => void;
};

function useAudioAnalyzer({
  audioRef,
  mediaStream,
  analyserNode,
  fftSize = 8192,
  smoothing = 0.68,
  onError,
}: AudioAnalyzerOptions = {}) {
  const analyserRef = useRef<AnalyserNode | null>(null);
  const owned = useRef<{
    context: AudioContext;
    analyser: AnalyserNode;
    source: AudioNode;
    stream: boolean;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [node, setNode] = useState<AnalyserNode | null>(null);
  const generation = useRef(0);
  const size = 2 ** Math.round(Math.log2(clamp(fftSize, 32, 32768, 8192)));
  const smoothingValue = clamp(smoothing, 0, 0.99, 0.68);

  const connect = useCallback(async () => {
    const version = generation.current;
    try {
      if (
        Number(Boolean(audioRef)) + Number(Boolean(mediaStream)) + Number(Boolean(analyserNode)) >
        1
      )
        throw new Error('Provide one audio source: audioRef, mediaStream, or analyserNode.');
      if (analyserNode) {
        analyserRef.current = analyserNode;
        setNode(analyserNode);
        setError(null);
        // Caller owns external nodes, their settings, routing, and context activation.
        return analyserNode;
      }
      const element = audioRef?.current;
      if (!element && !mediaStream) return null;
      if (!owned.current) {
        if (!window.AudioContext) throw new Error('Web Audio is unavailable in this browser.');
        if (element) {
          const url = new URL(element.currentSrc || element.src, document.baseURI);
          if (url.protocol !== 'blob:' && url.origin !== location.origin && !element.crossOrigin)
            throw new Error(
              'Remote audio requires crossOrigin="anonymous" before loading and a CORS-enabled source.',
            );
        }
        if (element && !mediaGraph.context) mediaGraph.context = new AudioContext();
        const context = element ? (mediaGraph.context as AudioContext) : new AudioContext();
        const analyser = context.createAnalyser();
        analyser.fftSize = size;
        analyser.minDecibels = -92;
        analyser.maxDecibels = -12;
        analyser.smoothingTimeConstant = smoothingValue;
        let source: AudioNode;
        try {
          if (element) {
            let cached = mediaGraph.elements.get(element);
            if (!cached) {
              cached = context.createMediaElementSource(element);
              cached.connect(context.destination);
              mediaGraph.elements.set(element, cached);
            }
            source = cached;
          } else source = context.createMediaStreamSource(mediaStream as MediaStream);
          source.connect(analyser);
        } catch (cause) {
          analyser.disconnect();
          if (!element) void context.close().catch(() => {});
          throw cause;
        }
        owned.current = { context, analyser, source, stream: !element };
        analyserRef.current = analyser;
      }
      const connection = owned.current;
      if (connection.context.state === 'suspended') await connection.context.resume();
      // Ignore completion from a source that was replaced or unmounted while resuming.
      if (owned.current !== connection) return null;
      setNode(connection.analyser);
      setError(null);
      return connection.analyser;
    } catch (cause) {
      if (version !== generation.current) return null;
      const message = cause instanceof Error ? cause.message : 'Unable to connect audio analysis.';
      setError(message);
      onError?.(message);
      return null;
    }
  }, [audioRef, mediaStream, analyserNode, size, smoothingValue, onError]);

  const activateLatest = useEffectEvent(() => {
    void connect();
  });
  useEffect(() => {
    setNode(null);
    setError(null);
    const element = audioRef?.current;
    const activate = () => {
      activateLatest();
    };
    element?.addEventListener('play', activate);
    if (analyserNode || mediaStream || (element && !element.paused)) activate();
    return () => {
      generation.current++;
      element?.removeEventListener('play', activate);
      const connection = owned.current;
      if (connection) {
        connection.source.disconnect(connection.analyser);
        connection.analyser.disconnect();
        if (connection.stream) void connection.context.close().catch(() => {});
      }
      owned.current = null;
      analyserRef.current = null;
    };
  }, [audioRef, mediaStream, analyserNode]);

  useEffect(() => {
    if (owned.current) {
      owned.current.analyser.fftSize = size;
      owned.current.analyser.smoothingTimeConstant = smoothingValue;
    }
  }, [size, smoothingValue]);

  return { analyserRef, node, ready: node !== null, error, connect };
}

type AudioVisualizerVariant =
  | 'radial'
  | 'halo'
  | 'bars'
  | 'wave'
  | 'silk'
  | 'orb'
  | 'led'
  | 'scope';
type AudioVisualizerTheme = 'classic' | 'acoustic' | 'neon' | 'sunset' | 'progress';
type VisualizerPalette = {
  name: string;
  getBarStyle: (
    index: number,
    total: number,
    progress: number,
    amplitude: number,
    frequencyHz: number,
  ) => string;
};

const VISUALIZER_THEMES: Record<AudioVisualizerTheme, VisualizerPalette> = {
  classic: {
    name: 'Theme monochrome',
    getBarStyle: () => '', // Theme-aware ink is resolved by the canvas renderer.
  },
  acoustic: {
    name: '7-Zone Acoustic Color-Coding (20Hz–20kHz)',
    getBarStyle: (_i, _total, _progress, amp, freqHz) => {
      const zone = getAcousticZoneForHz(freqHz);
      const lightness = 50 + Math.min(34, amp * 28);
      return `hsla(${zone.hue}, 92%, ${lightness}%, ${0.48 + Math.min(0.52, amp * 0.55)})`;
    },
  },
  progress: {
    name: 'Radial Progress Tracker',
    getBarStyle: () => '', // Theme-aware progress ink is resolved by the canvas renderer.
  },
  neon: {
    name: 'Cyber Cyan & Violet',
    getBarStyle: (i, total, _progress, amp) => {
      const hue = 180 + (i / total) * 110;
      const lightness = 50 + amp * 20;
      return `hsla(${hue}, 95%, ${lightness}%, ${0.6 + amp * 0.4})`;
    },
  },
  sunset: {
    name: 'Amber Glow',
    getBarStyle: (i, total, _progress, amp) => {
      const hue = 15 + (i / total) * 45;
      const lightness = 52 + amp * 20;
      return `hsla(${hue}, 95%, ${lightness}%, ${0.55 + amp * 0.45})`;
    },
  },
};

function getVisualBandEnergy(data: Uint8Array, lowHz: number, highHz: number, sampleRate: number) {
  if (!data.length || lowHz >= sampleRate / 2) return 0;
  const nyquist = sampleRate / 2;
  const binCount = data.length;
  const exactLowBin = Math.max(0.5, (lowHz / nyquist) * binCount);
  const exactHighBin = Math.min(
    binCount - 1,
    Math.max(exactLowBin + 0.5, (highHz / nyquist) * binCount),
  );

  const lowBin = Math.max(1, Math.floor(exactLowBin));
  const highBin = Math.min(binCount - 1, Math.ceil(exactHighBin));

  let sum = 0;
  let peak = 0;
  let weightSum = 0;
  for (let b = lowBin; b <= highBin; b++) {
    let weight = 1.0;
    if (b === lowBin && exactLowBin > lowBin) weight = 1 - (exactLowBin - lowBin);
    else if (b === highBin && exactHighBin < highBin) weight = 1 - (highBin - exactHighBin);
    weight = Math.max(0.15, weight);

    const val = data[b];
    sum += val * weight;
    if (val > peak) peak = val;
    weightSum += weight;
  }
  const avg = weightSum > 0 ? sum / weightSum : 0;
  const rawNorm = (peak * 0.65 + avg * 0.35) / 255;

  const centerHz = (lowHz + highHz) * 0.5;
  let eqComp = 1.0;
  if (centerHz <= 60) eqComp = 0.9;
  else if (centerHz <= 250) eqComp = 0.98;
  else if (centerHz <= 500) eqComp = 1.08;
  else if (centerHz <= 2000) eqComp = 1.22;
  else if (centerHz <= 4000) eqComp = 1.36;
  else if (centerHz <= 6000) eqComp = 1.5;
  else eqComp = 1.68;

  const gated = Math.max(0, rawNorm - 0.03);
  return gated ** 1.12 * eqComp;
}

export type {
  AudioAnalyzerOptions,
  AudioVisualizerTheme,
  AudioVisualizerVariant,
  VisualizerPalette,
};
export {
  ACOUSTIC_ZONES,
  clamp,
  getAcousticZoneForHz,
  getAudioBandEnergy,
  getVisualBandEnergy,
  useAudioAnalyzer,
  VISUALIZER_THEMES,
};
