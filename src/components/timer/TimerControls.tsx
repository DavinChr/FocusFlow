"use client";

import { motion } from "framer-motion";
import { Play, Pause, SkipForward, RotateCcw } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function TimerControls() {
  const { isActive, toggle, reset, mode, completePomodoroSession, settings } = useStore();

  const handleSkip = () => {
    if (mode === "focus") {
      completePomodoroSession();
    } else {
      useStore.getState().setMode("focus");
    }
  };

  return (
    <div className="flex items-center gap-4">
      {/* Reset */}
      <motion.button
        id="btn-reset"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={reset}
        className="w-11 h-11 rounded-full glass-card-subtle flex items-center justify-center text-white/50 hover:text-white/90 transition-colors duration-200"
        aria-label="Reset timer"
      >
        <RotateCcw size={16} />
      </motion.button>

      {/* Play / Pause — main CTA */}
      <motion.button
        id="btn-play-pause"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggle}
        className="relative w-20 h-20 rounded-full flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        aria-label={isActive ? "Pause timer" : "Start timer"}
      >
        {/* Gradient background */}
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: "linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)",
            boxShadow: "0 0 30px rgba(124,58,237,0.5), 0 8px 32px rgba(0,0,0,0.3)",
          }}
        />
        {/* Active pulse ring */}
        {isActive && (
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-violet-400"
            animate={{ scale: [1, 1.15, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <span className="relative z-10 text-white">
          {isActive ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" className="ml-1" />}
        </span>
      </motion.button>

      {/* Skip */}
      <motion.button
        id="btn-skip"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSkip}
        className="w-11 h-11 rounded-full glass-card-subtle flex items-center justify-center text-white/50 hover:text-white/90 transition-colors duration-200"
        aria-label="Skip to next session"
      >
        <SkipForward size={16} />
      </motion.button>
    </div>
  );
}
