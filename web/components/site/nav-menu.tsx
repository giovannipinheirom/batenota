"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** A menu item that opens a panel of links: by click or key, and by hover with a mouse. Escape, a link or leaving closes it. */
export function NavMenu({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        // With a mouse the panel is already open by hover: the click keeps it open instead of closing it.
        onClick={(event) => setOpen((event.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !open)}
        className={cn(className, "cursor-pointer gap-1.5")}
      >
        {label}
        <ChevronDown aria-hidden size={16} strokeWidth={1.75} className={cn("text-text-3 transition-transform duration-200", open && "rotate-180")} />
      </button>
      {/* The padding on top joins the panel to the button, so the mouse can cross the gap. */}
      <div id={id} hidden={!open} className="absolute left-0 top-full pt-4" onClick={(event) => (event.target as Element).closest("a") && setOpen(false)}>
        <div className="fade-in min-w-[240px] rounded-[20px] border border-border bg-white p-2 shadow-[0_24px_48px_-16px_rgba(17,21,59,0.28)]">{children}</div>
      </div>
    </div>
  );
}
