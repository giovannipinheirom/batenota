import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "accent" | "warn" | "danger" | "info" | "gray";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  accent: "text-ink bg-via-amarela border-transparent",
  warn: "text-ink bg-surface border-warn/50",
  danger: "text-ink bg-via-rosa border-transparent",
  info: "text-accent bg-accent-surface border-accent-border",
  gray: "text-text-2 bg-text/[0.04] border-border-strong",
};

function Badge({ variant = "gray", dot = true, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-[6px] border px-2.5 py-1 text-[13px] font-semibold leading-none",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {dot && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export { Badge, type BadgeProps, type BadgeVariant };
