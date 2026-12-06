import React, { useCallback, useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

const TARGET_GAIN = 0.14;
const RAMP_DURATION_SEC = 1.5;
const SILENCE_THRESHOLD = 0.0002;
const MAX_PADDING_TRIM_SEC = 0.15;

/**
 * Finds tight loop boundaries inside a decoded MP3 AudioBuffer by trimming
 * leading/trailing encoder silence padding (< -74 dBFS within 150ms edges)
 * so AudioBufferSourceNode loops cleanly with zero audible gap or click.
 */
function computeSeamlessLoopBounds(buffer: AudioBuffer): { loopStart: number; loopEnd: number } {
  const sampleRate = buffer.sampleRate;
  const maxTrimSamples = Math.min(
    Math.floor(sampleRate * MAX_PADDING_TRIM_SEC),
    Math.floor(buffer.length / 4)
  );

  let startSample = 0;
  let endSample = buffer.length - 1;

  for (let i = 0; i < maxTrimSamples; i++) {
    let silent = true;
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      if (Math.abs(buffer.getChannelData(ch)[i]) >= SILENCE_THRESHOLD) {
        silent = false;
        break;
      }
    }
    if (!silent) {
      startSample = i;
      break;
    }
  }

  for (let i = buffer.length - 1; i >= buffer.length - maxTrimSamples; i--) {
    let silent = true;
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      if (Math.abs(buffer.getChannelData(ch)[i]) >= SILENCE_THRESHOLD) {
        silent = false;
        break;
      }
    }
    if (!silent) {
      endSample = i + 1;
      break;
    }
  }

  const loopStart = startSample / sampleRate;
  const loopEnd = endSample / sampleRate;

  if (loopEnd <= loopStart + 0.5) {
    return { loopStart: 0, loopEnd: buffer.duration };
  }

  return { loopStart, loopEnd };
}

export const SoundPill: React.FC = () => {
  const [isActive, setIsActive] = useState(false);

  const pillRef = useRef<HTMLButtonElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const decodedBufferRef = useRef<AudioBuffer | null>(null);
  const fetchPromiseRef = useRef<Promise<ArrayBuffer> | null>(null);
  const loopBoundsRef = useRef<{ loopStart: number; loopEnd: number }>({
    loopStart: 0,
    loopEnd: 0,
  });

  const isStartingRef = useRef(false);
  const userMutedRef = useRef(false);
  const activeRef = useRef(false);
  const fadeTokenRef = useRef(0);

  // Prefetch raw audio bytes quietly in the background
  const getRawAudioBytes = useCallback((): Promise<ArrayBuffer> => {
    if (!fetchPromiseRef.current) {
      fetchPromiseRef.current = fetch(siteConfig.contact.audioTrack).then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load audio track (${res.status})`);
        }
        return res.arrayBuffer();
      });
    }
    return fetchPromiseRef.current;
  }, []);

  const ensureAudioGraphReady = useCallback(async () => {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (!audioCtxRef.current) {
      const ctx = new AudioContextCtor();
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.connect(ctx.destination);
      audioCtxRef.current = ctx;
      gainNodeRef.current = gain;
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (!decodedBufferRef.current) {
      const rawBytes = await getRawAudioBytes();
      // Clone slice so decodeAudioData never detaches a shared buffer across retries
      const decoded = await ctx.decodeAudioData(rawBytes.slice(0));
      decodedBufferRef.current = decoded;
      loopBoundsRef.current = computeSeamlessLoopBounds(decoded);
    }

    if (!sourceNodeRef.current && decodedBufferRef.current && gainNodeRef.current) {
      const source = ctx.createBufferSource();
      source.buffer = decodedBufferRef.current;
      source.loop = true;
      source.loopStart = loopBoundsRef.current.loopStart;
      source.loopEnd = loopBoundsRef.current.loopEnd;
      source.connect(gainNodeRef.current);
      source.start(0, loopBoundsRef.current.loopStart);
      sourceNodeRef.current = source;
    }
  }, [getRawAudioBytes]);

  const fadeGainTo = useCallback((targetValue: number) => {
    const ctx = audioCtxRef.current;
    const gain = gainNodeRef.current;
    if (!ctx || !gain) return;

    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(targetValue, now + RAMP_DURATION_SEC);
  }, []);

  const startOrUnmute = useCallback(async () => {
    if (isStartingRef.current || activeRef.current) return;
    isStartingRef.current = true;
    const token = ++fadeTokenRef.current;

    try {
      await ensureAudioGraphReady();
      // Abort if user muted while decoding was in flight
      if (userMutedRef.current || token !== fadeTokenRef.current) {
        return;
      }

      fadeGainTo(TARGET_GAIN);
      activeRef.current = true;
      setIsActive(true);
    } catch {
      // Fail gracefully if browser blocks autoplay or audio file is unavailable
      activeRef.current = false;
      setIsActive(false);
    } finally {
      isStartingRef.current = false;
    }
  }, [ensureAudioGraphReady, fadeGainTo]);

  const muteAudio = useCallback(() => {
    const token = ++fadeTokenRef.current;
    activeRef.current = false;
    setIsActive(false);
    fadeGainTo(0);

    window.setTimeout(() => {
      if (token === fadeTokenRef.current && !activeRef.current && audioCtxRef.current?.state === 'running') {
        void audioCtxRef.current.suspend();
      }
    }, RAMP_DURATION_SEC * 1000 + 80);
  }, [fadeGainTo]);

  const handleToggle = async () => {
    if (activeRef.current) {
      userMutedRef.current = true;
      muteAudio();
    } else {
      userMutedRef.current = false;
      await startOrUnmute();
    }
  };

  // Gently resume AudioContext on first page interaction (click/keydown) unless muted
  useEffect(() => {
    const handleFirstInteraction = (e: Event) => {
      if (e.target instanceof Node && pillRef.current?.contains(e.target)) {
        return;
      }
      if (!userMutedRef.current && !activeRef.current) {
        void startOrUnmute();
      }
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    window.addEventListener('click', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);

    return () => {
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };
  }, [startOrUnmute]);

  // Clean up Web Audio resources on unmount
  useEffect(() => {
    return () => {
      try {
        sourceNodeRef.current?.stop();
      } catch {
        // Ignore if already stopped
      }
      sourceNodeRef.current = null;
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  return (
    <button
      ref={pillRef}
      type="button"
      onClick={handleToggle}
      aria-pressed={isActive}
      aria-label={isActive ? 'Mute background audio' : 'Play background audio'}
      className="fixed bottom-[84px] left-5 md:bottom-6 md:left-6 z-40 inline-flex items-center gap-2.5 bg-[#141413]/85 backdrop-blur-md border border-[#2C2B28] text-[#F2EFE9] font-mono text-[11px] tracking-widest uppercase px-3.5 py-2 rounded-sm transition-colors duration-200 hover:border-[#C86D44] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C86D44]"
    >
      {/* 3-Bar Burnt Clay Equalizer */}
      <span className="inline-flex items-end gap-[3px] h-3" aria-hidden="true">
        <span
          className={`w-[2px] h-3 bg-[#C86D44] eq-bar ${
            isActive ? 'eq-bar-active-1' : 'scale-y-[0.25]'
          }`}
        />
        <span
          className={`w-[2px] h-3 bg-[#C86D44] eq-bar ${
            isActive ? 'eq-bar-active-2' : 'scale-y-[0.25]'
          }`}
        />
        <span
          className={`w-[2px] h-3 bg-[#C86D44] eq-bar ${
            isActive ? 'eq-bar-active-3' : 'scale-y-[0.25]'
          }`}
        />
      </span>

      <span>{isActive ? 'SOUND // ON' : 'SOUND // OFF'}</span>
    </button>
  );
};
