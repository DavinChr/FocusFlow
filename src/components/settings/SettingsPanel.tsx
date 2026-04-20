"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Timer, Palette, Bell, Zap } from "lucide-react";
import { useStore } from "@/store/useStore";
import { BACKGROUND_THEMES, BackgroundTheme } from "@/lib/constants";
import DurationSlider from "./DurationSlider";

export default function SettingsPanel() {
  const { isSettingsOpen, toggleSettings, settings, updateSettings } = useStore();

  return (
    <AnimatePresence>
      {isSettingsOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="settings-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={toggleSettings}
          />

          {/* Panel */}
          <motion.aside
            key="settings-panel"
            id="settings-panel"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm flex flex-col"
            style={{
              background: "rgba(10,10,20,0.92)",
              backdropFilter: "blur(30px)",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div>
                <h2 className="text-base font-bold text-white">Settings</h2>
                <p className="text-xs text-white/40 mt-0.5">Customize your focus experience</p>
              </div>
              <button
                id="close-settings"
                onClick={toggleSettings}
                className="w-8 h-8 rounded-xl glass-card-subtle flex items-center justify-center text-white/50 hover:text-white transition-colors"
                aria-label="Close settings"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">

              {/* ── Timer Durations ─────────────────────────────────────── */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-violet-500/20 flex items-center justify-center">
                    <Timer size={14} className="text-violet-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">Timer Durations</h3>
                </div>
                <div className="space-y-5">
                  <DurationSlider
                    id="focus-duration"
                    label="Focus Session"
                    value={settings.focusDuration}
                    min={5}
                    max={60}
                    onChange={(v) => updateSettings({ focusDuration: v })}
                    accentColor="#8b5cf6"
                  />
                  <DurationSlider
                    id="short-break"
                    label="Short Break"
                    value={settings.shortBreak}
                    min={1}
                    max={15}
                    onChange={(v) => updateSettings({ shortBreak: v })}
                    accentColor="#10b981"
                  />
                  <DurationSlider
                    id="long-break"
                    label="Long Break"
                    value={settings.longBreak}
                    min={5}
                    max={30}
                    onChange={(v) => updateSettings({ longBreak: v })}
                    accentColor="#3b82f6"
                  />
                </div>
              </section>

              {/* ── Background Themes ───────────────────────────────────── */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Palette size={14} className="text-blue-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">Background Theme</h3>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.entries(BACKGROUND_THEMES) as [BackgroundTheme, (typeof BACKGROUND_THEMES)[BackgroundTheme]][]).map(
                    ([key, theme]) => (
                      <button
                        key={key}
                        id={`theme-${key}`}
                        onClick={() => updateSettings({ bgTheme: key })}
                        className={`relative rounded-2xl overflow-hidden h-16 border transition-all duration-200 ${
                          settings.bgTheme === key
                            ? "border-violet-500 ring-1 ring-violet-500/30"
                            : "border-white/10 hover:border-white/25"
                        }`}
                        style={{ background: theme.preview }}
                        aria-label={`Select ${theme.label} theme`}
                      >
                        {settings.bgTheme === key && (
                          <motion.div
                            layoutId="theme-check"
                            className="absolute inset-0 flex items-center justify-center"
                          >
                            <span className="text-white text-xs">✓</span>
                          </motion.div>
                        )}
                        <span className="absolute bottom-1.5 left-0 right-0 text-center text-[9px] text-white/60 font-medium">
                          {theme.label.split(" ")[0]}
                        </span>
                      </button>
                    )
                  )}
                </div>
              </section>

              {/* ── Behavior ─────────────────────────────────────────────── */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center">
                    <Zap size={14} className="text-amber-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">Behavior</h3>
                </div>
                <div className="space-y-3">
                  <ToggleRow
                    id="toggle-autostart"
                    label="Auto-start breaks"
                    description="Automatically start break after focus"
                    checked={settings.autoStart}
                    onChange={(v) => updateSettings({ autoStart: v })}
                  />
                </div>
              </section>

              {/* ── Notifications ────────────────────────────────────────── */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Bell size={14} className="text-green-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">Notifications</h3>
                </div>
                <ToggleRow
                  id="toggle-notifications"
                  label="Browser notifications"
                  description="Alert when timer completes"
                  checked={settings.notificationsEnabled}
                  onChange={(v) => updateSettings({ notificationsEnabled: v })}
                />
              </section>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/5">
              <p className="text-[10px] text-white/20 text-center">
                Settings auto-saved · FocusFlow v1.0
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Toggle Row ──────────────────────────────────────────────────────────────────
function ToggleRow({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <div>
        <p className="text-sm text-white/70 font-medium">{label}</p>
        <p className="text-xs text-white/30 mt-0.5">{description}</p>
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-5 rounded-full transition-colors duration-300 focus:outline-none flex items-center ${
          checked ? "bg-violet-600" : "bg-white/10"
        }`}
      >
        <motion.div
          className="absolute w-4 h-4 bg-white rounded-full shadow"
          animate={{ x: checked ? 22 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}
