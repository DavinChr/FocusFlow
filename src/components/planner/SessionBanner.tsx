"use client";

import { motion } from "framer-motion";
import { X, Target, ChevronRight } from "lucide-react";
import { useStore } from "@/store/useStore";

function formatHours(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export default function SessionBanner() {
  const { customSession, currentRepetition, totalRepetitions, resetCustomSession, mode } = useStore();

  if (!customSession) return null;

  const progressPct = ((currentRepetition - 1) / totalRepetitions) * 100;

  return (
    <motion.div
      id="session-banner"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="session-banner"
    >
      {/* Progress bar */}
      <div className="session-banner-progress-track">
        <motion.div
          className="session-banner-progress-fill"
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      <div className="flex items-center justify-between px-4 py-2.5">
        {/* Left: session info */}
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-violet-500/20 flex items-center justify-center flex-shrink-0">
            <Target size={12} className="text-violet-400" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-white/90">
                Session {currentRepetition}/{totalRepetitions}
              </span>
              <ChevronRight size={10} className="text-white/30" />
              <span className="text-xs text-white/40 capitalize">{mode === "focus" ? "Focus" : "Break"}</span>
            </div>
            <p className="text-[10px] text-white/30 mt-0.5">
              {formatHours(customSession.totalMinutes)} plan · {customSession.focusMinutes}m focus · {customSession.breakMinutes}m break
            </p>
          </div>
        </div>

        {/* Right: dots + close */}
        <div className="flex items-center gap-2">
          {/* Repetition dots */}
          <div className="flex items-center gap-0.5 max-w-[80px] overflow-hidden">
            {Array.from({ length: Math.min(totalRepetitions, 8) }, (_, i) => (
              <div
                key={i}
                className="rounded-full flex-shrink-0 transition-all duration-300"
                style={{
                  width: i < currentRepetition - 1 ? "8px" : "5px",
                  height: i < currentRepetition - 1 ? "8px" : "5px",
                  background: i < currentRepetition - 1
                    ? "#8b5cf6"
                    : i === currentRepetition - 1
                    ? "rgba(139,92,246,0.6)"
                    : "rgba(255,255,255,0.1)",
                }}
              />
            ))}
            {totalRepetitions > 8 && (
              <span className="text-[9px] text-white/20 ml-0.5">+{totalRepetitions - 8}</span>
            )}
          </div>

          {/* End session */}
          <button
            id="btn-end-session"
            onClick={resetCustomSession}
            className="w-6 h-6 rounded-lg flex items-center justify-center text-white/20 hover:text-white/60 hover:bg-white/10 transition-all"
            aria-label="End custom session"
          >
            <X size={12} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
