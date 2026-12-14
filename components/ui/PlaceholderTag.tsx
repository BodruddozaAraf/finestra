import { SHOW_PLACEHOLDERS } from "@/lib/placeholder";

/**
 * A stamp on invented content, so nobody reviewing a dev build mistakes a
 * stand-in for the real thing. Renders nothing in production, where the
 * placeholder content itself is dropped as well (lib/placeholder.ts).
 * Yellow on ink, so it reads on any surface.
 */
export function PlaceholderTag({ className = "" }: { className?: string }) {
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <span
      className={`banner inline-block border-2 border-dashed border-[var(--color-plate)] bg-[var(--color-ink)] px-2 py-1 text-[0.62rem] uppercase leading-none tracking-[0.06em] text-[var(--color-plate)] ${className}`}
    >
      Placeholder
    </span>
  );
}
