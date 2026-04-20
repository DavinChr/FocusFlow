"use client";

import { motion } from "framer-motion";
import { Brain, Coffee, Sunset } from "lucide-react";
import { useStore } from "@/store/useStore";
import { TimerMode, MODE_LABELS, MODE_COLORS } from "@/lib/constants";

const MODES: {
  mode: TimerMode;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  description: string;
}[] = [
  {
    mode: "focus",
    label: MODE_LABELS.focus,
    shortLabel: "Focus",
    icon: <Brain size={15} />,
    description: "Deep work session",
  },
  {
    mode: "short",
    label: MODE_LABELS.short,
    shortLabel: "Short",
    icon: <Coffee size={15} />,
    description: "Quick recharge",
  },
  {
    mode: "long",
    label: MODE_LABELS.long,
    shortLabel: "Long",
    icon: <Sunset size={15} />,
    description: "Full reset",
  },
];

export default function ModeSelector() {
  const { mode, setMode, settings } = useStore();

  return (
    <div className="mode-selector-wrapper">
      <div className="mode-selector-track">
        {MODES.map(({ mode: m, label, shortLabel, icon, description }) => {
          const isActive = mode === m;
          const colors = MODE_COLORS[m];

          return (
            <motion.button
              key={m}
              id={`mode-${m}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setMode(m)}
              className="mode-btn"
              aria-label={`Switch to ${label} mode`}
            >
              {/* Active background pill */}
              {isActive && (
                <motion.div
                  layoutId="mode-active-pill"
                  className="mode-active-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}

              {/* Content */}
              <span className="mode-btn-content">
                {/* Icon */}
                <motion.span
                  className="mode-icon"
                  animate={{
                    color: isActive ? "#fff" : "rgba(255,255,255,0.35)",
                    scale: isActive ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {icon}
                </motion.span>

                {/* Text */}
                <span className="mode-text-group">
                  <motion.span
                    className="mode-label"
                    animate={{ color: isActive ? "#ffffff" : "rgba(255,255,255,0.45)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="hidden sm:inline">{label}</span>
                    <span className="sm:hidden">{shortLabel}</span>
                  </motion.span>
                  <motion.span
                    className="mode-description hidden sm:block"
                    animate={{ opacity: isActive ? 0.6 : 0.25 }}
                    transition={{ duration: 0.2 }}
                  >
                    {description}
                  </motion.span>
                </span>

                {/* Active dot */}
                {isActive && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mode-active-dot"
                    style={{ background: colors.glow.replace("0.4", "0.9") }}
                  />
                )}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
