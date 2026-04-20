"use client";

import { motion } from "framer-motion";
import { Target, Clock, Flame } from "lucide-react";
import { useStore } from "@/store/useStore";
import GlassCard from "../ui/GlassCard";

export default function StatsWidget() {
  const { todaySessions, totalMinutesFocused, currentStreak, pomodoroCount } = useStore();

  const stats = [
    {
      id: "stat-sessions",
      icon: <Target size={14} className="text-violet-400" />,
      label: "Today",
      value: todaySessions,
      unit: todaySessions === 1 ? "session" : "sessions",
      color: "text-violet-400",
    },
    {
      id: "stat-total",
      icon: <Clock size={14} className="text-blue-400" />,
      label: "Total",
      value: totalMinutesFocused,
      unit: "min focused",
      color: "text-blue-400",
    },
    {
      id: "stat-streak",
      icon: <Flame size={14} className="text-amber-400" />,
      label: "Streak",
      value: currentStreak,
      unit: currentStreak === 1 ? "day" : "days",
      color: "text-amber-400",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 w-full">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.id}
          id={stat.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
        >
          <GlassCard variant="subtle" className="p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1.5">
              {stat.icon}
              <span className="text-[10px] text-white/40 font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
            <motion.p
              key={stat.value}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`text-xl font-bold ${stat.color}`}
            >
              {stat.value}
            </motion.p>
            <p className="text-[10px] text-white/30 mt-0.5">{stat.unit}</p>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
