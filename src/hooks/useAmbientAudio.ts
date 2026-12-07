import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { AmbientSynth } from '../lib/ambientSynth';

type Source = 'file' | 'synth' | null;

/**
 * Ambient background audio. `start()` must be invoked from a user gesture
 * (the "Open Invitation" button) to satisfy browser autoplay policies.
 */
export function useAmbientAudio() {
  const { src, volume, synthFallback } = weddingConfig.audio;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<AmbientSynth | null>(null);
  const fadeRef = useRef<number | null>(null);
  const sourceRef = useRef<Source>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [source, setSource] = useState<Source>(null);
  const [unavailable, setUnavailable] = useState(false);

  const fadeTo = useCallback((el: HTMLAudioElement, target: number, done?: () => void) => {
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    fadeRef.current = window.setInterval(() => {
      const next = el.volume + (target > el.volume ? 0.03 : -0.05);
      if ((target > el.volume && next >= target) || (target <= el.volume && next <= target)) {
        el.volume = Math.max(0, Math.min(1, target));
        if (fadeRef.current) window.clearInterval(fadeRef.current);
        done?.();
      } else {
        el.volume = Math.max(0, Math.min(1, next));
      }
    }, 60);
  }, []);

  const fallbackToSynth = useCallback(() => {
    const synth = synthRef.current;
    if (synthFallback && synth?.isSupported) {
      synth.start();
      sourceRef.current = 'synth';
      setSource('synth');
      setIsPlaying(true);
    } else {
      setUnavailable(true);
      setIsPlaying(false);
    }
  }, [synthFallback]);

  const start = useCallback(() => {
    if (synthFallback && !synthRef.current) {
      synthRef.current = new AmbientSynth();
      synthRef.current.prepare();
    }
    if (!src) {
      fallbackToSynth();
      return;
    }
    const el = audioRef.current ?? new Audio(src);
    audioRef.current = el;
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0;
    el.onerror = () => {
      if (sourceRef.current !== 'synth') {
        el.pause();
        fallbackToSynth();
      }
    };
    el.play()
      .then(() => {
        if (sourceRef.current === 'synth') return;
        sourceRef.current = 'file';
        setSource('file');
        setIsPlaying(true);
        fadeTo(el, volume);
      })
      .catch(() => {
        if (sourceRef.current !== 'synth') fallbackToSynth();
      });
  }, [src, volume, synthFallback, fadeTo, fallbackToSynth]);

  const toggle = useCallback(() => {
    if (unavailable) return;
    if (source === null) {
      start();
      return;
    }
    if (source === 'synth') {
      if (isPlaying) synthRef.current?.pause();
      else synthRef.current?.start();
      setIsPlaying(!isPlaying);
      return;
    }
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      fadeTo(el, 0, () => el.pause());
      setIsPlaying(false);
    } else {
      void el.play().then(() => fadeTo(el, volume));
      setIsPlaying(true);
    }
  }, [unavailable, source, isPlaying, start, fadeTo, volume]);

  // Pause when the tab is hidden; resume when visible again.
  useEffect(() => {
    const onVis = () => {
      if (!isPlaying) return;
      if (document.hidden) {
        audioRef.current?.pause();
        synthRef.current?.pause();
      } else if (source === 'file') {
        void audioRef.current?.play();
      } else if (source === 'synth') {
        synthRef.current?.start();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [isPlaying, source]);

  useEffect(
    () => () => {
      if (fadeRef.current) window.clearInterval(fadeRef.current);
      audioRef.current?.pause();
      synthRef.current?.dispose();
    },
    [],
  );

  return { isPlaying, source, unavailable, start, toggle };
}
