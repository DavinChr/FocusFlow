"use client";

import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { MODE_COLORS, TimerMode } from "@/lib/constants";

interface TimerCircleProps {
  progress: number; // 0 to 1
}

const SIZE = 320;
const STROKE_WIDTH = 10;
const RADIUS = (SIZE - STROKE_WIDTH * 2) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TimerCircle({ progress }: TimerCircleProps) {
  const mode = useStore((s) => s.mode) as TimerMode;
  const isActive = useStore((s) => s.isActive);
  const colors = MODE_COLORS[mode];

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="relative flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: isActive
            ? [`0 0 60px ${colors.glow}`, `0 0 100px ${colors.glow}`, `0 0 60px ${colors.glow}`]
            : [`0 0 30px ${colors.glow}80`],
        }}
        transition={{ duration: 2, repeat: isActive ? Infinity : 0, ease: "easeInOut" }}
      />

      <svg
        width={SIZE}
        height={SIZE}
        className="rotate-[-90deg]"
        aria-hidden="true"
      >
        {/* Gradient definitions */}
        <defs>
          <linearGradient id="focusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="shortGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="longGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Track circle (background) */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={STROKE_WIDTH}
        />

        {/* Inner decorative ring */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS - 18}
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth={1}
        />

        {/* Progress arc */}
        <motion.circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={colors.stroke}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          filter="url(#glow)"
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 1, ease: "linear" }}
        />

        {/* Tick marks */}
        {Array.from({ length: 60 }, (_, i) => {
          const angle = (i / 60) * 360;
          const rad = (angle * Math.PI) / 180;
          const isMajor = i % 5 === 0;
          const innerR = RADIUS + STROKE_WIDTH / 2 + (isMajor ? 10 : 5);
          const outerR = RADIUS + STROKE_WIDTH / 2 + (isMajor ? 18 : 9);
          const cx = SIZE / 2;
          const cy = SIZE / 2;

          return (
            <line
              key={i}
              x1={cx + Math.cos(rad) * innerR}
              y1={cy + Math.sin(rad) * innerR}
              x2={cx + Math.cos(rad) * outerR}
              y2={cy + Math.sin(rad) * outerR}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth={isMajor ? 2 : 1}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* Center pulse dot when active */}
      {isActive && (
        <motion.div
          className="absolute w-2 h-2 rounded-full bg-white"
          animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: STROKE_WIDTH + 2, left: SIZE / 2 - 4 }}
        />
      )}
    </div>
  );
}
