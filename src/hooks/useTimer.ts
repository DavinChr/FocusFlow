"use client";

import { useEffect, useRef, useCallback } from "react";
import { useStore } from "@/store/useStore";

export function useTimer() {
  const {
    seconds,
    isActive,
    mode,
    tick,
    completePomodoroSession,
    setSeconds,
    settings,
  } = useStore();

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Calibration: track when the current second started
  const nextTickTimeRef = useRef<number | null>(null);
  const secondsRef = useRef(seconds);
  secondsRef.current = seconds;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    nextTickTimeRef.current = null;
  }, []);

  // Recalibrate when tab becomes visible again
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && isActive) {
        // Calculate how many seconds should have elapsed while tab was hidden
        if (nextTickTimeRef.current !== null) {
          const now = Date.now();
          const elapsed = Math.floor((now - nextTickTimeRef.current) / 1000);
          if (elapsed > 0) {
            const newSeconds = Math.max(0, secondsRef.current - elapsed);
            setSeconds(newSeconds);
            nextTickTimeRef.current = now + 1000;
          }
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [isActive, setSeconds]);

  // Main timer tick loop with drift correction
  useEffect(() => {
    clearTimer();

    if (!isActive) return;

    nextTickTimeRef.current = Date.now() + 1000;

    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const drift = now - (nextTickTimeRef.current ?? now);

      // Schedule next tick corrected for drift
      nextTickTimeRef.current = now - drift + 1000;

      if (secondsRef.current <= 1) {
        clearTimer();
        // Session complete
        if (mode === "focus") {
          completePomodoroSession();
          // Request browser notification
          if (settings.notificationsEnabled && "Notification" in window && Notification.permission === "granted") {
            new Notification("FocusFlow ✅", {
              body: "Focus session complete! Time for a break.",
              icon: "/icon.png",
            });
          }
        } else {
          // Break complete → go back to focus
          const { setMode } = useStore.getState();
          setMode("focus");
          if (settings.notificationsEnabled && "Notification" in window && Notification.permission === "granted") {
            new Notification("FocusFlow 🎯", {
              body: "Break over! Ready to focus?",
              icon: "/icon.png",
            });
          }
        }
        return;
      }

      tick();
    }, 1000);

    return () => clearTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, mode]);

  // Request notification permission once
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const totalDuration = (() => {
    switch (mode) {
      case "focus": return settings.focusDuration;
      case "short": return settings.shortBreak;
      case "long": return settings.longBreak;
    }
  })();

  const progress = totalDuration > 0 ? 1 - seconds / totalDuration : 0;

  return { seconds, progress, totalDuration };
}
