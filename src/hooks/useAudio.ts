"use client";

import { useEffect, useRef, useCallback } from "react";
import { Howl } from "howler";
import { useStore } from "@/store/useStore";
import { AUDIO_TRACKS } from "@/lib/constants";

// Web Audio API context — shared across audio types
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioCtx;
}

// ─── Generated Audio Nodes ──────────────────────────────────────────────────────
interface GeneratedAudio {
  source: AudioBufferSourceNode | null;
  gainNode: GainNode;
  stop: () => void;
  setVolume: (v: number) => void;
}

function createRainAudio(volume: number): GeneratedAudio {
  const ctx = getAudioContext();
  const gainNode = ctx.createGain();
  gainNode.gain.value = volume * 0.4;
  gainNode.connect(ctx.destination);

  // Create buffer of pink-ish noise (rain simulation)
  const bufferSize = ctx.sampleRate * 4; // 4 seconds looped
  const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink noise filter (Paul Kellet's algorithm)
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(gainNode);
  source.start();

  return {
    source,
    gainNode,
    stop: () => {
      try { source.stop(); } catch {}
      gainNode.disconnect();
    },
    setVolume: (v: number) => {
      gainNode.gain.setTargetAtTime(v * 0.4, ctx.currentTime, 0.1);
    },
  };
}

function createWhiteNoiseAudio(volume: number): GeneratedAudio {
  const ctx = getAudioContext();
  const gainNode = ctx.createGain();
  gainNode.gain.value = volume * 0.15;
  gainNode.connect(ctx.destination);

  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(gainNode);
  source.start();

  return {
    source,
    gainNode,
    stop: () => {
      try { source.stop(); } catch {}
      gainNode.disconnect();
    },
    setVolume: (v: number) => {
      gainNode.gain.setTargetAtTime(v * 0.15, ctx.currentTime, 0.1);
    },
  };
}

// ─── Hook ────────────────────────────────────────────────────────────────────────
export function useAudio() {
  const { currentTrackId, volume, isAudioPlaying, setTrack, setVolume, setAudioPlaying } =
    useStore();

  const howlRef = useRef<Howl | null>(null);
  const generatedRef = useRef<GeneratedAudio | null>(null);

  const stopAll = useCallback(() => {
    if (howlRef.current) {
      howlRef.current.fade(howlRef.current.volume(), 0, 400);
      setTimeout(() => { howlRef.current?.stop(); howlRef.current?.unload(); howlRef.current = null; }, 450);
    }
    if (generatedRef.current) {
      generatedRef.current.stop();
      generatedRef.current = null;
    }
  }, []);

  // When track changes
  useEffect(() => {
    stopAll();

    if (!currentTrackId || !isAudioPlaying) return;

    const track = AUDIO_TRACKS.find((t) => t.id === currentTrackId);
    if (!track) return;

    if (track.type === "stream" && track.src) {
      const howl = new Howl({
        src: [track.src],
        html5: true,
        volume: 0,
        loop: true,
        onloaderror: () => {
          console.warn("Audio stream failed to load:", track.src);
        },
      });
      howl.play();
      howl.fade(0, volume, 1000);
      howlRef.current = howl;
    } else if (track.type === "generated") {
      // Defer to allow React to finish rendering
      setTimeout(() => {
        let gen: GeneratedAudio | null = null;
        if (track.generatedType === "rain") {
          gen = createRainAudio(volume);
        } else if (track.generatedType === "whitenoise") {
          gen = createWhiteNoiseAudio(volume);
        }
        generatedRef.current = gen;
      }, 100);
    }

    return () => {
      // Don't stop on re-render, only on unmount or track change
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrackId, isAudioPlaying]);

  // When volume changes
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.volume(volume);
    }
    if (generatedRef.current) {
      generatedRef.current.setVolume(volume);
    }
  }, [volume]);

  // Cleanup on unmount
  useEffect(() => {
    return () => stopAll();
  }, [stopAll]);

  const selectTrack = useCallback(
    (id: string) => {
      if (currentTrackId === id && isAudioPlaying) {
        // Toggle off
        stopAll();
        setAudioPlaying(false);
        setTrack(null);
      } else {
        setTrack(id);
        setAudioPlaying(true);
      }
    },
    [currentTrackId, isAudioPlaying, setTrack, setAudioPlaying, stopAll]
  );

  const togglePlayback = useCallback(() => {
    if (isAudioPlaying) {
      stopAll();
      setAudioPlaying(false);
    } else if (currentTrackId) {
      setAudioPlaying(true);
    }
  }, [isAudioPlaying, currentTrackId, stopAll, setAudioPlaying]);

  return {
    currentTrackId,
    volume,
    isAudioPlaying,
    selectTrack,
    togglePlayback,
    setVolume,
  };
}
