"use client";

import { cn } from "@/lib/utils";

interface DurationSliderProps {
  id: string;
  label: string;
  value: number;  // seconds
  min: number;    // minutes
  max: number;    // minutes
  onChange: (seconds: number) => void;
  accentColor?: string;
}

export default function DurationSlider({
  id,
  label,
  value,
  min,
  max,
  onChange,
  accentColor = "#8b5cf6",
}: DurationSliderProps) {
  const minutes = Math.round(value / 60);
  const percentage = ((minutes - min) / (max - min)) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm text-white/60 font-medium">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onChange(Math.max(min * 60, (minutes - 1) * 60))}
            className="w-6 h-6 rounded-lg glass-card-subtle flex items-center justify-center text-white/50 hover:text-white text-xs transition-colors"
            aria-label={`Decrease ${label}`}
          >
            −
          </button>
          <span
            className="text-sm font-bold min-w-[3rem] text-center rounded-xl px-2 py-0.5"
            style={{ color: accentColor }}
          >
            {minutes}m
          </span>
          <button
            onClick={() => onChange(Math.min(max * 60, (minutes + 1) * 60))}
            className="w-6 h-6 rounded-lg glass-card-subtle flex items-center justify-center text-white/50 hover:text-white text-xs transition-colors"
            aria-label={`Increase ${label}`}
          >
            +
          </button>
        </div>
      </div>

      <div className="relative h-2">
        {/* Track */}
        <div className="absolute inset-0 rounded-full bg-white/8" />
        {/* Fill */}
        <div
          className="absolute left-0 top-0 h-full rounded-full transition-all duration-150"
          style={{ width: `${percentage}%`, background: accentColor, opacity: 0.7 }}
        />
        {/* Input */}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          value={minutes}
          onChange={(e) => onChange(parseInt(e.target.value) * 60)}
          className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer duration-slider"
          style={{ "--accent": accentColor } as React.CSSProperties}
        />
      </div>
    </div>
  );
}
