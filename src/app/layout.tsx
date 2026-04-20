import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FocusFlow — Pomodoro Timer & Ambient Sounds",
  description:
    "A minimalist Pomodoro productivity app with ambient soundscapes. Boost your focus with time-blocking and lofi beats.",
  keywords: ["pomodoro", "focus", "productivity", "timer", "lofi", "ambient sounds", "study"],
  authors: [{ name: "FocusFlow" }],
  openGraph: {
    title: "FocusFlow — Stay in the Zone",
    description: "Pomodoro timer meets ambient workspace. Focus deeper, work smarter.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
