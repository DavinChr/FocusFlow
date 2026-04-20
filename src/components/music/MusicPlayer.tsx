"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/hooks/useAudio";
import { AUDIO_TRACKS } from "@/lib/constants";
import TrackCard from "./TrackCard";
import GlassCard from "../ui/GlassCard";

export default function MusicPlayer() {
  const { currentTrackId, volume, isAudioPlaying, selectTrack, setVolume } = useAudio();

  return (
    <GlassCard className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Ambient Sounds</h3>
          <p className="text-xs text-white/40 mt-0.5">Focus with the right vibe</p>
        </div>
        {/* Volume */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setVolume(volume === 0 ? 0.6 : 0)}
            className="text-white/40 hover:text-white/80 transition-colors"
            aria-label={volume === 0 ? "Unmute" : "Mute"}
          >
            {volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <input
            id="volume-slider"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="volume-slider w-20 h-1 rounded-full appearance-none cursor-pointer"
            aria-label="Volume"
          />
          <span className="text-[10px] text-white/30 w-7 text-right">
            {Math.round(volume * 100)}%
          </span>
        </div>
      </div>

      {/* Track grid */}
      <div className="grid grid-cols-3 gap-2">
        {AUDIO_TRACKS.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            isSelected={currentTrackId === track.id}
            isPlaying={isAudioPlaying}
            onSelect={selectTrack}
          />
        ))}
      </div>

      {/* Now playing label */}
      {currentTrackId && isAudioPlaying && (
        <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2">
          <div className="flex items-end gap-0.5">
            {[1, 1.5, 1, 1.8, 1].map((h, i) => (
              <div
                key={i}
                className="w-0.5 bg-violet-400 rounded-full animate-pulse"
                style={{ height: `${h * 4}px`, animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
          <span className="text-[11px] text-white/40">
            Now playing:{" "}
            <span className="text-white/60 font-medium">
              {AUDIO_TRACKS.find((t) => t.id === currentTrackId)?.label}
            </span>
          </span>
        </div>
      )}
    </GlassCard>
  );
}
