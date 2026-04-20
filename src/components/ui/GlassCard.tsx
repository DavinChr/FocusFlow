"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "solid" | "subtle";
  noPadding?: boolean;
}

export default function GlassCard({
  children,
  className,
  variant = "default",
  noPadding = false,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border transition-all duration-300",
        !noPadding && "p-6",
        variant === "default" && "glass-card",
        variant === "solid" && "glass-card-solid",
        variant === "subtle" && "glass-card-subtle",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
