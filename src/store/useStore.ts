"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEFAULT_DURATIONS,
  POMODOROS_BEFORE_LONG_BREAK,
  TimerMode,
  BackgroundTheme,
} from "@/lib/constants";

// ─── Settings Slice ─────────────────────────────────────────────────────────────
interface Settings {
  focusDuration: number;   // seconds
  shortBreak: number;
  longBreak: number;
  autoStart: boolean;
  bgTheme: BackgroundTheme;
  showSeconds: boolean;
  notificationsEnabled: boolean;
}

// ─── Timer Slice ─────────────────────────────────────────────────────────────────
interface TimerSlice {
  seconds: number;
  isActive: boolean;
  mode: TimerMode;
  pomodoroCount: number;
  sessionStartTime: number | null; // Date.now() when started
  tick: () => void;
  toggle: () => void;
  reset: () => void;
  setMode: (mode: TimerMode) => void;
  completePomodoroSession: () => void;
  setSeconds: (s: number) => void;
}

// ─── Audio Slice ─────────────────────────────────────────────────────────────────
interface AudioSlice {
  currentTrackId: string | null;
  volume: number;
  isAudioPlaying: boolean;
  setTrack: (id: string | null) => void;
  setVolume: (v: number) => void;
  setAudioPlaying: (playing: boolean) => void;
}

// ─── Stats Slice ─────────────────────────────────────────────────────────────────
interface StatsSlice {
  todaySessions: number;
  totalMinutesFocused: number;
  currentStreak: number;
  lastSessionDate: string | null;
  incrementSession: (minutes: number) => void;
}

// ─── Custom Session Slice ────────────────────────────────────────────────────────
export interface CustomSession {
  totalMinutes: number;   // total study time in minutes
  focusMinutes: number;   // focus block duration
  breakMinutes: number;   // short break duration
}

interface CustomSessionSlice {
  customSession: CustomSession | null;
  isPlannerOpen: boolean;
  currentRepetition: number;       // which repetition we're on (1-based)
  totalRepetitions: number;        // total focus blocks that fit
  setCustomSession: (s: CustomSession | null) => void;
  togglePlanner: () => void;
  advanceRepetition: () => void;
  resetCustomSession: () => void;
}

// ─── Full Store ─────────────────────────────────────────────────────────────
interface FocusFlowStore extends TimerSlice, AudioSlice, StatsSlice, CustomSessionSlice {
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  isSettingsOpen: boolean;
  toggleSettings: () => void;
}

export const useStore = create<FocusFlowStore>()(
  persist(
    (set, get) => ({
      // ── Settings ──────────────────────────────────────────────────────────────
      settings: {
        focusDuration: DEFAULT_DURATIONS.focus,
        shortBreak: DEFAULT_DURATIONS.short,
        longBreak: DEFAULT_DURATIONS.long,
        autoStart: false,
        bgTheme: "midnight",
        showSeconds: true,
        notificationsEnabled: true,
      },
      updateSettings: (patch) => {
        set((state) => ({ settings: { ...state.settings, ...patch } }));
        // If durations changed and timer is not running, sync seconds
        const { isActive, mode, settings } = get();
        if (!isActive) {
          const newSettings = { ...get().settings, ...patch };
          const durationMap: Record<TimerMode, number> = {
            focus: newSettings.focusDuration,
            short: newSettings.shortBreak,
            long: newSettings.longBreak,
          };
          set({ seconds: durationMap[mode] });
        }
      },

      isSettingsOpen: false,
      toggleSettings: () => set((s) => ({ isSettingsOpen: !s.isSettingsOpen })),

      // ── Timer ─────────────────────────────────────────────────────────────────
      seconds: DEFAULT_DURATIONS.focus,
      isActive: false,
      mode: "focus",
      pomodoroCount: 0,
      sessionStartTime: null,

      tick: () =>
        set((state) => {
          if (state.seconds <= 0) return state;
          return { seconds: state.seconds - 1 };
        }),

      toggle: () =>
        set((state) => ({
          isActive: !state.isActive,
          sessionStartTime: !state.isActive ? Date.now() : state.sessionStartTime,
        })),

      reset: () => {
        const { mode, settings } = get();
        const durationMap: Record<TimerMode, number> = {
          focus: settings.focusDuration,
          short: settings.shortBreak,
          long: settings.longBreak,
        };
        set({ seconds: durationMap[mode], isActive: false, sessionStartTime: null });
      },

      setMode: (mode) => {
        const { settings } = get();
        const durationMap: Record<TimerMode, number> = {
          focus: settings.focusDuration,
          short: settings.shortBreak,
          long: settings.longBreak,
        };
        set({ mode, seconds: durationMap[mode], isActive: false, sessionStartTime: null });
      },

      setSeconds: (s) => set({ seconds: s }),

      completePomodoroSession: () => {
        const { pomodoroCount, settings, incrementSession } = get();
        const newCount = pomodoroCount + 1;
        const minutesFocused = Math.round(settings.focusDuration / 60);
        incrementSession(minutesFocused);

        const isLongBreak = newCount % POMODOROS_BEFORE_LONG_BREAK === 0;
        const nextMode: TimerMode = isLongBreak ? "long" : "short";
        const nextDuration = isLongBreak ? settings.longBreak : settings.shortBreak;

        set({
          pomodoroCount: newCount,
          mode: nextMode,
          seconds: nextDuration,
          isActive: settings.autoStart,
          sessionStartTime: settings.autoStart ? Date.now() : null,
        });
      },

      // ── Custom Session ─────────────────────────────────────────────────────────
      customSession: null,
      isPlannerOpen: false,
      currentRepetition: 1,
      totalRepetitions: 0,
      setCustomSession: (session) => {
        if (!session) {
          set({ customSession: null, currentRepetition: 1, totalRepetitions: 0 });
          return;
        }
        // Calculate how many focus blocks fit in total time
        const cycleMinutes = session.focusMinutes + session.breakMinutes;
        const reps = Math.floor(session.totalMinutes / cycleMinutes);
        const finalFocus = session.totalMinutes - reps * cycleMinutes;
        const totalReps = reps + (finalFocus >= session.focusMinutes ? 1 : 0);
        // Update settings to match custom session durations
        set({
          customSession: session,
          currentRepetition: 1,
          totalRepetitions: Math.max(1, totalReps),
          isPlannerOpen: false,
        });
        get().updateSettings({
          focusDuration: session.focusMinutes * 60,
          shortBreak: session.breakMinutes * 60,
        });
        get().setMode("focus");
      },
      togglePlanner: () => set((s) => ({ isPlannerOpen: !s.isPlannerOpen })),
      advanceRepetition: () =>
        set((s) => ({ currentRepetition: Math.min(s.currentRepetition + 1, s.totalRepetitions) })),
      resetCustomSession: () =>
        set({ customSession: null, currentRepetition: 1, totalRepetitions: 0 }),

      // ── Audio ─────────────────────────────────────────────────────────────────
      currentTrackId: null,
      volume: 0.6,
      isAudioPlaying: false,
      setTrack: (id) => set({ currentTrackId: id }),
      setVolume: (v) => set({ volume: v }),
      setAudioPlaying: (playing) => set({ isAudioPlaying: playing }),

      // ── Stats ─────────────────────────────────────────────────────────────────
      todaySessions: 0,
      totalMinutesFocused: 0,
      currentStreak: 0,
      lastSessionDate: null,
      incrementSession: (minutes) => {
        const today = new Date().toDateString();
        set((state) => {
          const isNewDay = state.lastSessionDate !== today;
          const streak = isNewDay
            ? state.currentStreak + 1
            : state.currentStreak;
          const todaySessions = isNewDay ? 1 : state.todaySessions + 1;
          return {
            todaySessions,
            totalMinutesFocused: state.totalMinutesFocused + minutes,
            currentStreak: streak,
            lastSessionDate: today,
          };
        });
      },
    }),
    {
      name: "focusflow-store",
      partialize: (state) => ({
        settings: state.settings,
        pomodoroCount: state.pomodoroCount,
        todaySessions: state.todaySessions,
        totalMinutesFocused: state.totalMinutesFocused,
        currentStreak: state.currentStreak,
        lastSessionDate: state.lastSessionDate,
        volume: state.volume,
        currentTrackId: state.currentTrackId,
      }),
    }
  )
);
