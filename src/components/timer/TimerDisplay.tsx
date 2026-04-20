"use client";

import { motion, AnimatePresence } from "framer-motion";
import { formatTime } from "@/lib/utils";
import { useStore } from "@/store/useStore";
import { MODE_COLORS, MODE_LABELS, TimerMode } from "@/lib/constants";

interface TimerDisplayProps {
  seconds: number;
}

export default function TimerDisplay({ seconds }: TimerDisplayProps) {
  const mode = useStore((s) => s.mode) as TimerMode;
  const isActive = useStore((s) => s.isActive);
  const pomodoroCount = useStore((s) => s.pomodoroCount);
  const colors = MODE_COLORS[mode];

  const timeStr = formatTime(seconds);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none select-none">
      {/* Mode label */}
      <AnimatePresence mode="wait">
        <motion.span
          key={mode}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.3 }}
          className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40"
        >
          {MODE_LABELS[mode]}
        </motion.span>
      </AnimatePresence>

      {/* Time digits */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode}-${Math.floor(seconds / 60)}`}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.05, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="relative"
        >
          <span
            className="font-mono text-7xl font-bold tracking-tighter"
            style={{
              background: `linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.65) 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "none",
            }}
          >
            {timeStr}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Active indicator */}
      <motion.div
        className="flex items-center gap-1.5 mt-1"
        animate={{ opacity: isActive ? 1 : 0.4 }}
        transition={{ duration: 0.3 }}
      >
        {isActive ? (
          <motion.div
            className="flex items-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full"
                style={{ backgroundColor: colors.glow.replace("0.4", "0.9") }}
                animate={{ height: ["6px", "14px", "6px"] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>
        ) : (
          <span className="text-xs text-white/30 font-medium">paused</span>
        )}
      </motion.div>

      {/* Pomodoro count dots */}
      <div className="flex items-center gap-1.5 mt-2">
        {Array.from({ length: 4 }, (_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            animate={{
              width: i < pomodoroCount % 4 ? "10px" : "6px",
              height: i < pomodoroCount % 4 ? "10px" : "6px",
              opacity: i < pomodoroCount % 4 ? 1 : 0.25,
              backgroundColor: i < pomodoroCount % 4 ? "#8b5cf6" : "rgba(255,255,255,0.3)",
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
}
