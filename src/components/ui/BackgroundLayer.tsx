"use client";

import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";
import { BACKGROUND_THEMES } from "@/lib/constants";

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 20 + 15,
  delay: Math.random() * 10,
  opacity: Math.random() * 0.4 + 0.1,
}));

export default function BackgroundLayer() {
  const bgTheme = useStore((s) => s.settings.bgTheme);
  const themeClass = BACKGROUND_THEMES[bgTheme]?.class ?? "bg-midnight";

  return (
    <div className={cn("fixed inset-0 -z-10 overflow-hidden", themeClass)}>
      {/* Animated orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-noise" />
    </div>
  );
}
