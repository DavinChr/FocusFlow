"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AUDIO_TRACKS, TrackConfig } from "@/lib/constants";

interface TrackCardProps {
  track: TrackConfig;
  isSelected: boolean;
  isPlaying: boolean;
  onSelect: (id: string) => void;
}

export default function TrackCard({ track, isSelected, isPlaying, onSelect }: TrackCardProps) {
  const isActive = isSelected && isPlaying;

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(track.id)}
      className={cn(
        "relative flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all duration-300 cursor-pointer text-center w-full",
        isActive
          ? "border-violet-500/50 bg-violet-500/10"
          : "border-white/8 glass-card-subtle hover:border-white/20"
      )}
      aria-label={`${isActive ? "Stop" : "Play"} ${track.label}`}
      id={`track-${track.id}`}
    >
      {/* Active ring */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-2xl border border-violet-500/30"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      {/* Emoji */}
      <div className="relative">
        <span className="text-2xl">{track.emoji}</span>
        {isActive && (
          <motion.div
            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-violet-400"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>

      {/* Label */}
      <div>
        <p className={cn("text-xs font-semibold leading-tight", isActive ? "text-white" : "text-white/60")}>
          {track.label}
        </p>
        <p className="text-[10px] text-white/30 mt-0.5 leading-tight">{track.description}</p>
      </div>

      {/* Sound wave bars when playing */}
      {isActive && (
        <div className="flex items-end gap-0.5 h-4">
          {[0.6, 1, 0.7, 1, 0.5].map((h, i) => (
            <motion.div
              key={i}
              className="w-0.5 rounded-full bg-violet-400"
              animate={{ height: [`${h * 8}px`, `${h * 16}px`, `${h * 8}px`] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
            />
          ))}
        </div>
      )}
    </motion.button>
  );
}
