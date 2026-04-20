"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Target, Coffee, ChevronRight, Play, RotateCcw, Sparkles } from "lucide-react";
import { useStore, CustomSession } from "@/store/useStore";

// ─── Preset configs ───────────────────────────────────────────────────────────
const PRESETS: { label: string; emoji: string; config: CustomSession }[] = [
  { label: "Deep Work", emoji: "🧠", config: { totalMinutes: 120, focusMinutes: 25, breakMinutes: 5 } },
  { label: "Study Sprint", emoji: "📚", config: { totalMinutes: 180, focusMinutes: 40, breakMinutes: 7 } },
  { label: "Long Session", emoji: "🏆", config: { totalMinutes: 240, focusMinutes: 50, breakMinutes: 10 } },
  { label: "Quick Burst", emoji: "⚡", config: { totalMinutes: 60, focusMinutes: 20, breakMinutes: 5 } },
];

function formatHours(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

// ─── Mini number stepper ──────────────────────────────────────────────────────
function Stepper({
  id,
  label,
  sublabel,
  value,
  min,
  max,
  step,
  unit,
  color,
  onChange,
}: {
  id: string;
  label: string;
  sublabel: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  color: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="stepper-card">
      <div className="flex items-center gap-2 mb-3">
        <span className="stepper-dot" style={{ background: color }} />
        <div>
          <p className="text-sm font-semibold text-white/80">{label}</p>
          <p className="text-[11px] text-white/30">{sublabel}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => onChange(Math.max(min, value - step))}
          className="stepper-btn"
          aria-label={`Decrease ${label}`}
        >
          −
        </button>

        <div className="flex-1 text-center">
          <motion.span
            key={value}
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-2xl font-bold"
            style={{ color }}
          >
            {value}
          </motion.span>
          <span className="text-xs text-white/40 ml-1">{unit}</span>
        </div>

        <button
          onClick={() => onChange(Math.min(max, value + step))}
          className="stepper-btn"
          aria-label={`Increase ${label}`}
        >
          +
        </button>
      </div>

      {/* Mini slider */}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full mt-3 duration-slider h-1 appearance-none rounded-full"
        style={{ "--accent": color } as React.CSSProperties}
        aria-label={`${label} slider`}
      />
    </div>
  );
}

// ─── Visual timeline block ────────────────────────────────────────────────────
function TimelinePreview({
  reps,
  focusMin,
  breakMin,
  totalMin,
}: {
  reps: number;
  focusMin: number;
  breakMin: number;
  totalMin: number;
}) {
  const cycleMin = focusMin + breakMin;
  const displayReps = Math.min(reps, 8); // max 8 visible blocks
  const hasMore = reps > 8;

  return (
    <div className="mt-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-white/40 font-medium uppercase tracking-wider">Session Timeline</span>
        <span className="text-xs text-white/40">{formatHours(totalMin)} total</span>
      </div>
      <div className="flex items-center gap-1.5 flex-wrap">
        {Array.from({ length: displayReps }, (_, i) => {
          const isLastCycle = i === reps - 1;
          const remainingAfterFullCycles = totalMin - reps * cycleMin;
          const hasLastBreak = !isLastCycle || remainingAfterFullCycles < 0;
          const focusFraction = focusMin / (focusMin + (hasLastBreak ? breakMin : 0));

          return (
            <div key={i} className="flex items-center gap-0.5">
              {/* Focus block */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                className="timeline-focus-block"
                style={{ width: `${Math.max(18, focusMin * 1.2)}px` }}
                title={`Focus ${i + 1}: ${focusMin}m`}
              >
                <span className="timeline-label">{focusMin}m</span>
              </motion.div>

              {/* Break block (not after the last rep) */}
              {!isLastCycle && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: i * 0.04 + 0.15, duration: 0.2 }}
                  className="timeline-break-block"
                  style={{ width: `${Math.max(10, breakMin * 0.9)}px` }}
                  title={`Break: ${breakMin}m`}
                />
              )}
            </div>
          );
        })}
        {hasMore && (
          <div className="flex items-center gap-1 text-white/30">
            <span className="text-xs">+{reps - 8} more</span>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-2.5">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-violet-500/70" />
          <span className="text-[10px] text-white/30">Focus ({focusMin}m)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-emerald-500/50" />
          <span className="text-[10px] text-white/30">Break ({breakMin}m)</span>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Target size={10} className="text-violet-400" />
          <span className="text-[10px] text-violet-400 font-semibold">{reps} sessions</span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function SessionPlanner() {
  const { isPlannerOpen, togglePlanner, setCustomSession, customSession, currentRepetition, totalRepetitions, resetCustomSession } = useStore();

  const [totalHours, setTotalHours] = useState(2);
  const [totalMinutesExtra, setTotalMinutesExtra] = useState(0);
  const [focusMinutes, setFocusMinutes] = useState(40);
  const [breakMinutes, setBreakMinutes] = useState(7);

  const totalMinutes = totalHours * 60 + totalMinutesExtra;

  const { reps, totalFocusMin, totalBreakMin } = useMemo(() => {
    const cycleMin = focusMinutes + breakMinutes;
    if (cycleMin <= 0 || totalMinutes <= 0) return { reps: 0, totalFocusMin: 0, totalBreakMin: 0 };
    const fullCycles = Math.floor(totalMinutes / cycleMin);
    const remaining = totalMinutes - fullCycles * cycleMin;
    const extraRep = remaining >= focusMinutes ? 1 : 0;
    const total = fullCycles + extraRep;
    return {
      reps: Math.max(0, total),
      totalFocusMin: total * focusMinutes,
      totalBreakMin: (total - 1) * breakMinutes,
    };
  }, [totalMinutes, focusMinutes, breakMinutes]);

  const handleApplyPreset = (preset: typeof PRESETS[0]) => {
    const h = Math.floor(preset.config.totalMinutes / 60);
    const m = preset.config.totalMinutes % 60;
    setTotalHours(h);
    setTotalMinutesExtra(m);
    setFocusMinutes(preset.config.focusMinutes);
    setBreakMinutes(preset.config.breakMinutes);
  };

  const handleStart = () => {
    setCustomSession({ totalMinutes, focusMinutes, breakMinutes });
  };

  return (
    <AnimatePresence>
      {isPlannerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="planner-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={togglePlanner}
          />

          {/* Modal */}
          <motion.div
            key="planner-modal"
            id="session-planner-modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-lg mx-auto"
          >
            <div className="planner-modal">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/20 flex items-center justify-center">
                    <Sparkles size={16} className="text-violet-400" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">Session Planner</h2>
                    <p className="text-xs text-white/40">Design your custom study block</p>
                  </div>
                </div>
                <button
                  id="close-planner"
                  onClick={togglePlanner}
                  className="w-8 h-8 rounded-xl glass-card-subtle flex items-center justify-center text-white/40 hover:text-white transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Presets */}
              <div className="mb-5">
                <p className="text-[11px] text-white/30 uppercase tracking-wider mb-2.5">Quick presets</p>
                <div className="grid grid-cols-4 gap-2">
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      onClick={() => handleApplyPreset(p)}
                      className="preset-btn"
                      title={`${formatHours(p.config.totalMinutes)} · ${p.config.focusMinutes}m focus · ${p.config.breakMinutes}m break`}
                    >
                      <span className="text-lg">{p.emoji}</span>
                      <span className="text-[10px] text-white/50 font-medium mt-0.5">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/5 mb-5" />

              {/* Config inputs */}
              <div className="grid grid-cols-1 gap-3">
                {/* Total time row — hours + minutes */}
                <div className="planner-total-row">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={14} className="text-amber-400" />
                    <span className="text-sm font-semibold text-white/80">Total Study Time</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Stepper
                      id="total-hours"
                      label="Hours"
                      sublabel="Duration"
                      value={totalHours}
                      min={0}
                      max={8}
                      step={1}
                      unit="hr"
                      color="#f59e0b"
                      onChange={setTotalHours}
                    />
                    <Stepper
                      id="total-minutes-extra"
                      label="Minutes"
                      sublabel="Extra"
                      value={totalMinutesExtra}
                      min={0}
                      max={55}
                      step={5}
                      unit="min"
                      color="#f59e0b"
                      onChange={setTotalMinutesExtra}
                    />
                  </div>
                </div>

                {/* Focus + Break */}
                <div className="grid grid-cols-2 gap-3">
                  <Stepper
                    id="focus-minutes"
                    label="Focus Block"
                    sublabel="Work duration"
                    value={focusMinutes}
                    min={5}
                    max={90}
                    step={5}
                    unit="min"
                    color="#8b5cf6"
                    onChange={setFocusMinutes}
                  />
                  <Stepper
                    id="break-minutes"
                    label="Break"
                    sublabel="Rest duration"
                    value={breakMinutes}
                    min={1}
                    max={30}
                    step={1}
                    unit="min"
                    color="#10b981"
                    onChange={setBreakMinutes}
                  />
                </div>
              </div>

              {/* Timeline preview */}
              {reps > 0 && (
                <TimelinePreview
                  reps={reps}
                  focusMin={focusMinutes}
                  breakMin={breakMinutes}
                  totalMin={totalMinutes}
                />
              )}

              {reps === 0 && totalMinutes > 0 && (
                <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                  <p className="text-xs text-red-400 text-center">
                    Total time is too short for even one focus session ({focusMinutes}m)
                  </p>
                </div>
              )}

              {/* Summary stats */}
              {reps > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {[
                    { label: "Sessions", value: reps, color: "#8b5cf6" },
                    { label: "Focus time", value: `${Math.min(totalFocusMin, totalMinutes)}m`, color: "#8b5cf6" },
                    { label: "Break time", value: `${totalBreakMin}m`, color: "#10b981" },
                  ].map((s) => (
                    <div key={s.label} className="planner-stat-card">
                      <p className="text-[11px] text-white/30">{s.label}</p>
                      <p className="text-lg font-bold mt-0.5" style={{ color: s.color }}>{s.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex gap-3 mt-5">
                <button
                  onClick={togglePlanner}
                  className="flex-1 py-3 rounded-2xl text-sm font-medium text-white/40 glass-card-subtle hover:text-white/70 transition-colors"
                >
                  Cancel
                </button>
                <button
                  id="btn-start-session"
                  onClick={handleStart}
                  disabled={reps === 0}
                  className="flex-1 py-3 rounded-2xl text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  style={{
                    background: reps > 0 ? "linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)" : undefined,
                    boxShadow: reps > 0 ? "0 4px 20px rgba(124,58,237,0.4)" : undefined,
                  }}
                >
                  <Play size={14} fill="white" />
                  Start {reps > 0 ? `${reps} Sessions` : "Session"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
