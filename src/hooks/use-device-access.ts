'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type DeviceKind = 'microphone' | 'camera' | 'screen';

export type DeviceAccessState = {
  readonly stream: MediaStream | null;
  readonly pending: boolean;
  readonly error: string | null;
};

const KINDS: readonly DeviceKind[] = ['microphone', 'camera', 'screen'];

/** Shared immutable idle state — enables O(1) reference equality checks to skip no-op renders. */
const IDLE_STATE: DeviceAccessState = Object.freeze({
  stream: null,
  pending: false,
  error: null,
});

const INITIAL_DEVICES: Record<DeviceKind, DeviceAccessState> = Object.freeze({
  microphone: IDLE_STATE,
  camera: IDLE_STATE,
  screen: IDLE_STATE,
});

const CONSTRAINTS: Record<Exclude<DeviceKind, 'screen'>, MediaStreamConstraints> = {
  microphone: { audio: true, video: false },
  camera: { video: true, audio: false },
};

const DISPLAY_CONSTRAINTS: DisplayMediaStreamOptions = {
  video: true,
  audio: false,
};

function stopTracks(stream: MediaStream | null) {
  if (!stream) return;
  for (const track of stream.getTracks()) {
    track.stop();
  }
}

function formatError(error: unknown): string {
  if (!(error instanceof Error)) return 'Device access failed. Please try again.';
  switch (error.name) {
    case 'NotAllowedError':
      return 'Access was denied or the picker was dismissed. Try again when ready.';
    case 'NotFoundError':
      return 'No matching device was found.';
    case 'NotReadableError':
      return 'The device is busy or unavailable.';
    default:
      return error.message || 'Device access failed. Please try again.';
  }
}

/** Own this hook above a setup screen if streams must survive navigation within your call flow. */
export function useDeviceAccess() {
  const [devices, setDevices] = useState<Record<DeviceKind, DeviceAccessState>>(INITIAL_DEVICES);

  // Track live streams, request versions, and in-flight promises without allocating on re-renders
  const streams = useRef<Record<DeviceKind, MediaStream | null>>({
    microphone: null,
    camera: null,
    screen: null,
  });
  const inflight = useRef<Record<DeviceKind, Promise<MediaStream | null> | null>>({
    microphone: null,
    camera: null,
    screen: null,
  });
  const version = useRef<Record<DeviceKind, number>>({
    microphone: 0,
    camera: 0,
    screen: 0,
  });

  const stop = useCallback((kind: DeviceKind) => {
    version.current[kind]++;
    inflight.current[kind] = null;
    stopTracks(streams.current[kind]);
    streams.current[kind] = null;

    // Bail out of re-render if this device is already in the exact IDLE_STATE
    setDevices((prev) => (prev[kind] === IDLE_STATE ? prev : { ...prev, [kind]: IDLE_STATE }));
  }, []);

  const stopAll = useCallback(() => {
    for (const kind of KINDS) {
      version.current[kind]++;
      inflight.current[kind] = null;
      stopTracks(streams.current[kind]);
      streams.current[kind] = null;
    }
    // Single batched state update that bails out if alreadyINITIAL_DEVICES
    setDevices((prev) =>
      prev.microphone === IDLE_STATE && prev.camera === IDLE_STATE && prev.screen === IDLE_STATE
        ? prev
        : INITIAL_DEVICES,
    );
  }, []);

  useEffect(() => stopAll, [stopAll]);

  const start = useCallback(
    (kind: DeviceKind): Promise<MediaStream | null> => {
      const existing = streams.current[kind];
      if (existing?.active) return Promise.resolve(existing);

      // If a permission prompt is already open for this device, share the in-flight promise
      const pending = inflight.current[kind];
      if (pending) return pending;

      // Clean up any dead stream before requesting a new one
      stopTracks(existing);
      streams.current[kind] = null;

      const request = ++version.current[kind];
      setDevices((prev) => ({
        ...prev,
        [kind]: { stream: null, pending: true, error: null },
      }));

      // Invoke media APIs synchronously inside the user gesture before awaiting
      const promise = (async (): Promise<MediaStream | null> => {
        try {
          if (!window.isSecureContext || !navigator.mediaDevices) {
            throw new Error('Device access requires HTTPS or localhost.');
          }
          const media = navigator.mediaDevices;
          if (kind === 'screen' && !media.getDisplayMedia) {
            throw new Error('Screen sharing is unavailable in this browser.');
          }

          const stream = await (kind === 'screen'
            ? media.getDisplayMedia(DISPLAY_CONSTRAINTS)
            : media.getUserMedia(CONSTRAINTS[kind]));

          // If stopped or unmounted while awaiting permission, release hardware immediately
          if (version.current[kind] !== request) {
            stopTracks(stream);
            return null;
          }

          if (!stream.active) {
            stopTracks(stream);
            throw new Error('The selected device is no longer available.');
          }

          streams.current[kind] = stream;

          const onTrackEnded = () => {
            // Only stop if every track in the stream has ended (or if the primary track ended)
            if (streams.current[kind] === stream) stop(kind);
          };

          for (const track of stream.getTracks()) {
            track.addEventListener('ended', onTrackEnded, { once: true });
          }

          setDevices((prev) => ({
            ...prev,
            [kind]: { stream, pending: false, error: null },
          }));

          return stream;
        } catch (error) {
          if (version.current[kind] === request) {
            setDevices((prev) => ({
              ...prev,
              [kind]: { stream: null, pending: false, error: formatError(error) },
            }));
          }
          return null;
        } finally {
          if (version.current[kind] === request) {
            inflight.current[kind] = null;
          }
        }
      })();

      inflight.current[kind] = promise;
      return promise;
    },
    [stop],
  );

  return { devices, start, stop, stopAll };
}
