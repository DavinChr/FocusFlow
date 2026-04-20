export const DEFAULT_DURATIONS = {
  focus: 25 * 60,       // 25 minutes in seconds
  short: 5 * 60,        // 5 minutes
  long: 15 * 60,        // 15 minutes
} as const;

export const POMODOROS_BEFORE_LONG_BREAK = 4;

export type TimerMode = "focus" | "short" | "long";

export const MODE_LABELS: Record<TimerMode, string> = {
  focus: "Focus",
  short: "Short Break",
  long: "Long Break",
};

export const MODE_COLORS: Record<TimerMode, { gradient: string; stroke: string; glow: string }> = {
  focus: {
    gradient: "from-violet-600 via-purple-600 to-indigo-600",
    stroke: "url(#focusGradient)",
    glow: "rgba(139,92,246,0.4)",
  },
  short: {
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    stroke: "url(#shortGradient)",
    glow: "rgba(20,184,166,0.4)",
  },
  long: {
    gradient: "from-blue-500 via-sky-500 to-cyan-400",
    stroke: "url(#longGradient)",
    glow: "rgba(59,130,246,0.4)",
  },
};

export type BackgroundTheme =
  | "midnight"
  | "ocean"
  | "forest"
  | "sunset"
  | "arctic"
  | "cosmic";

export const BACKGROUND_THEMES: Record<BackgroundTheme, { label: string; class: string; preview: string }> = {
  midnight: {
    label: "Midnight Purple",
    class: "bg-midnight",
    preview: "linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0d1117 100%)",
  },
  ocean: {
    label: "Ocean Deep",
    class: "bg-ocean",
    preview: "linear-gradient(135deg, #0a1628 0%, #0c3547 50%, #0a2a3a 100%)",
  },
  forest: {
    label: "Forest Night",
    class: "bg-forest",
    preview: "linear-gradient(135deg, #0a1a0f 0%, #0d2b1a 50%, #091a12 100%)",
  },
  sunset: {
    label: "Sunset Ember",
    class: "bg-sunset",
    preview: "linear-gradient(135deg, #1a0a0a 0%, #2d1010 50%, #1a0d05 100%)",
  },
  arctic: {
    label: "Arctic",
    class: "bg-arctic",
    preview: "linear-gradient(135deg, #0a1628 0%, #0f2a4a 50%, #091520 100%)",
  },
  cosmic: {
    label: "Cosmic",
    class: "bg-cosmic",
    preview: "linear-gradient(135deg, #0d0a1a 0%, #1a0a2e 30%, #0a1a1a 70%, #0d0a1a 100%)",
  },
};

export interface TrackConfig {
  id: string;
  label: string;
  emoji: string;
  description: string;
  // For lofi: a chill lofi stream; others generated via Web Audio
  src: string | null;
  type: "stream" | "generated";
  generatedType?: "rain" | "whitenoise" | "brownoise";
}

export const AUDIO_TRACKS: TrackConfig[] = [
  {
    id: "lofi",
    label: "Lofi Hip-Hop",
    emoji: "🎵",
    description: "Chill beats to focus & study",
    src: "https://stream.zeno.fm/f3wvbbqmdg8uv",
    type: "stream",
  },
  {
    id: "rain",
    label: "Rain Sounds",
    emoji: "🌧️",
    description: "Gentle rain for deep concentration",
    src: null,
    type: "generated",
    generatedType: "rain",
  },
  {
    id: "whitenoise",
    label: "White Noise",
    emoji: "📻",
    description: "Pure focus, zero distractions",
    src: null,
    type: "generated",
    generatedType: "whitenoise",
  },
];
