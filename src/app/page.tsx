"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Settings, Zap, CalendarClock } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useTimer } from "@/hooks/useTimer";

import BackgroundLayer from "@/components/ui/BackgroundLayer";
import TimerCircle from "@/components/timer/TimerCircle";
import TimerDisplay from "@/components/timer/TimerDisplay";
import TimerControls from "@/components/timer/TimerControls";
import ModeSelector from "@/components/timer/ModeSelector";
import MusicPlayer from "@/components/music/MusicPlayer";
import SettingsPanel from "@/components/settings/SettingsPanel";
import StatsWidget from "@/components/stats/StatsWidget";
import GlassCard from "@/components/ui/GlassCard";
import SessionPlanner from "@/components/planner/SessionPlanner";
import SessionBanner from "@/components/planner/SessionBanner";

export default function HomePage() {
  const { toggleSettings, isActive, togglePlanner, customSession } = useStore();
  const { seconds, progress } = useTimer();

  return (
    <>
      {/* Dynamic background */}
      <BackgroundLayer />

      {/* Settings panel overlay */}
      <SettingsPanel />

      {/* Session Planner modal */}
      <SessionPlanner />

      {/* ── Top Nav ─────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isActive ? 0 : 1, y: isActive ? -10 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-5"
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-900/30">
            <Zap size={15} fill="white" className="text-white" />
          </div>
          <div>
            <span className="font-bold text-white text-sm tracking-tight block leading-none">FocusFlow</span>
            <span className="text-[10px] text-white/30 leading-none">Stay in the zone</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Session planner button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            id="btn-planner"
            onClick={togglePlanner}
            className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card-subtle text-white/50 hover:text-white/90 transition-colors text-xs font-medium"
            aria-label="Open session planner"
          >
            <CalendarClock size={14} />
            <span className="hidden sm:inline">Plan Session</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            id="btn-settings"
            onClick={toggleSettings}
            className="w-9 h-9 rounded-xl glass-card-subtle flex items-center justify-center text-white/50 hover:text-white/90 transition-colors"
            aria-label="Open settings"
          >
            <Settings size={15} />
          </motion.button>
        </div>
      </motion.header>

      {/* Focus Mode: slim top bar when active */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-3 right-3 z-30 flex gap-2"
          >
            <button
              onClick={togglePlanner}
              className="px-3 py-1.5 rounded-xl text-xs text-white/25 glass-card-subtle hover:text-white/60 transition-colors"
            >
              <CalendarClock size={11} className="inline mr-1" />
              plan
            </button>
            <button
              onClick={toggleSettings}
              className="px-3 py-1.5 rounded-xl text-xs text-white/25 glass-card-subtle hover:text-white/60 transition-colors"
            >
              <Settings size={11} className="inline mr-1" />
              settings
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Session Banner (below header when custom session active) ── */}
      <AnimatePresence>
        {customSession && (
          <div className="fixed top-16 left-0 right-0 z-20 flex justify-center px-4">
            <div className="w-full max-w-lg">
              <SessionBanner />
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <main
        id="main-content"
        className="relative min-h-screen flex flex-col items-center justify-center px-6 gap-10"
        style={{ paddingTop: customSession ? "80px" : "80px", paddingBottom: "48px" }}
      >
        {/* Mode selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="w-full max-w-lg"
        >
          <ModeSelector />
        </motion.div>

        {/* Timer — the hero element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative"
        >
          <TimerCircle progress={progress} />
          <TimerDisplay seconds={seconds} />
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <TimerControls />
        </motion.div>

        {/* Bottom section — fades out in focus mode */}
        <motion.div
          className="w-full max-w-lg space-y-5"
          animate={{ opacity: isActive ? 0.1 : 1, scale: isActive ? 0.98 : 1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <StatsWidget />
          </motion.div>

          {/* Music player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <MusicPlayer />
          </motion.div>

          {/* Session planner CTA — shown when no custom session active */}
          <AnimatePresence>
            {!customSession && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.6 }}
              >
                <button
                  onClick={togglePlanner}
                  className="w-full planner-cta-card"
                  id="btn-planner-cta"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center flex-shrink-0">
                      <CalendarClock size={16} className="text-violet-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-white/70">Plan a Study Session</p>
                      <p className="text-[11px] text-white/30 mt-0.5">
                        Set total time, focus & break durations — we'll handle the repetitions
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-white/25">
                    <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/8">3h study</span>
                    <span>→</span>
                    <span className="px-2 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400/70">4× 40m focus</span>
                    <span>+</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/70">7m breaks</span>
                  </div>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 0 : 0.3 }}
        transition={{ duration: 0.4 }}
        className="fixed bottom-4 left-0 right-0 text-center text-[10px] text-white/20 pointer-events-none"
      >
        FocusFlow · Built with Next.js + Framer Motion
      </motion.footer>
    </>
  );
}
