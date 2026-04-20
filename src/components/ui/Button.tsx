"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "icon" | "danger";
  size?: "sm" | "md" | "lg" | "xl";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 disabled:opacity-50 disabled:cursor-not-allowed",
          // Variants
          variant === "primary" && "btn-primary",
          variant === "ghost" && "btn-ghost",
          variant === "icon" && "btn-icon",
          variant === "danger" && "btn-danger",
          // Sizes
          size === "sm" && "px-3 py-1.5 text-sm rounded-xl",
          size === "md" && "px-5 py-2.5 text-sm rounded-2xl",
          size === "lg" && "px-8 py-4 text-base rounded-2xl",
          size === "xl" && "w-20 h-20 rounded-full text-xl",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
