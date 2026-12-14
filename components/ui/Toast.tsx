"use client";

import { useEffect, useSyncExternalStore } from "react";
import styles from "./Toast.module.css";

/**
 * One small printed slip at the foot of the screen, for "done" messages that
 * need no answer (a code copied, a product name copied).
 *
 * The store is a module-level variable plus a listener set rather than a
 * context, so anything can call toast() without sitting inside a provider,
 * and <Toaster /> is mounted once in the root layout.
 */

type Slip = { id: number; message: string };

let current: Slip | null = null;
let nextId = 1;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

/** Show a message. A new one replaces the one showing, so slips never stack. */
export function toast(message: string) {
  current = { id: nextId++, message };
  emit();
}

function dismiss(id: number) {
  if (current?.id !== id) return;
  current = null;
  emit();
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** How long a slip stays up, counted only while the tab is in view. */
const VISIBLE_MS = 4000;

export function Toaster() {
  const slip = useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );

  // The clock runs only while the page is visible. The Instagram button copies
  // and then opens a new tab or the app, and the slip is there to be read when
  // the customer comes back, not to expire behind their back.
  useEffect(() => {
    if (!slip) return;
    let left = VISIBLE_MS;
    let started = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const run = () => {
      started = Date.now();
      timer = setTimeout(() => dismiss(slip.id), left);
    };
    const pause = () => {
      if (timer === undefined) return;
      clearTimeout(timer);
      timer = undefined;
      left = Math.max(1200, left - (Date.now() - started));
    };
    const onVisibility = () => (document.hidden ? pause() : run());

    if (!document.hidden) run();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [slip]);

  return (
    // The live region is always in the DOM, so screen readers are already
    // listening when a message arrives. Below md the slip is nearly as wide
    // as the screen, so it rides above the Spin & Win badge (bottom-right)
    // rather than landing on it; from md there is room for both side by side.
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-center px-4 pb-[calc(max(1rem,env(safe-area-inset-bottom))+4.75rem)] md:pb-[max(1.25rem,env(safe-area-inset-bottom))]"
    >
      {slip && (
        <p
          key={slip.id}
          // The yellow plate with ink lettering, as the "field" lozenge: the
          // registration offset comes from the page, so it shows against
          // the black board.
          className={`${styles.slip} reg-plate pointer-events-auto max-w-[34ch] border-[3px] border-[var(--color-ink)] bg-[var(--color-plate)] px-5 py-3 text-center text-[0.95rem] leading-snug text-[var(--color-ink)]`}
        >
          {slip.message}
        </p>
      )}
    </div>
  );
}

/**
 * Copy text to the clipboard and say so. Call it straight from a click
 * handler: the copy starts synchronously, inside the user's gesture, so a link
 * that opens a new tab in the same click does not cost the page its focus
 * before the browser has accepted the write.
 */
export function copyWithToast(text: string, message: string) {
  const fallback = () => {
    // The old route, for browsers without the async clipboard or where it
    // was refused (an insecure origin, an embedded view).
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  };

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(
      () => toast(message),
      () => toast(fallback() ? message : `Copy this: ${text}`),
    );
  } else {
    toast(fallback() ? message : `Copy this: ${text}`);
  }
}
