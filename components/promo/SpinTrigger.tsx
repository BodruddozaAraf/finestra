"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { X } from "@phosphor-icons/react/dist/ssr";
import { SEGMENTS, readSpin, type SpinRecord } from "@/lib/spin";
import { SPIN_OPEN_EVENT } from "./openSpin";
import styles from "./SpinTrigger.module.css";

/**
 * The Spin & Win badge: a yellow lozenge pinned bottom-right, mounted once in
 * the root layout so it rides along on every page. It also owns the dialog,
 * which the footer's plain "Spin & Win" link opens through `openSpin()`.
 *
 * Bottom-right, because that is where a thumb already is and because Next's
 * dev-tools button sits bottom-left. It steps out of the way (slides off and
 * goes inert) whenever something marked `data-spin-clear` reaches the foot of
 * the screen: the product page's order buttons and the footer, which carries
 * its own link. The toast is lifted clear of it on narrow screens (Toast.tsx).
 *
 * It can be put away for the rest of the visit, and once a device has spun
 * and lost there is nothing more to offer, so it does not come back. A winner
 * keeps it, relabelled, as the way back to their code.
 */

// The dialog and the wheel load on demand: most visitors never open them.
const loadDialog = () => import("./SpinWheelDialog");
const SpinWheelDialog = dynamic(loadDialog, { ssr: false });

const HIDDEN_KEY = "finestra:spin:hidden";
/** Set once the first-visit nudge has played, so it plays once per device. */
const NUDGED_KEY = "finestra:spin:nudged";
/** How long a first visit sits before the badge gives its one wiggle. */
const NUDGE_DELAY = 3000;

type State = "loading" | "hidden" | "fresh" | "won";

function stateFor(rec: SpinRecord | null): State {
  if (!rec) return "fresh";
  const seg = SEGMENTS.find((s) => s.id === rec.segmentId);
  return seg?.prize && rec.code ? "won" : "hidden";
}

/** A small wheel in the three plates, ink-keyed, so the badge says what it is
 * before it is read. */
function WheelMark() {
  const fills = ["var(--color-ink)", "var(--color-tin)", "var(--color-plate)"];
  const r = 10;
  const at = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${(r * Math.sin(rad)).toFixed(2)} ${(-r * Math.cos(rad)).toFixed(2)}`;
  };
  return (
    <svg viewBox="-12 -12 24 24" className="size-[22px] shrink-0" aria-hidden>
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d={`M0 0 L${at(i * 60)} A${r} ${r} 0 0 1 ${at(i * 60 + 60)} Z`}
          style={{ fill: fills[i % 3] }}
        />
      ))}
      <circle r={r} fill="none" style={{ stroke: "var(--color-ink)" }} strokeWidth={2.5} />
      <circle r={2.4} style={{ fill: "var(--color-ink)" }} />
    </svg>
  );
}

export function SpinTrigger() {
  // Nothing renders on the server or in the first client pass: whether the
  // badge shows depends on this device's storage. It is pinned, so appearing
  // a moment later moves nothing on the page.
  const [state, setState] = useState<State>("loading");
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [ducked, setDucked] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(HIDDEN_KEY) === "1";
    } catch {}
    setState(dismissed ? "hidden" : stateFor(readSpin()));
  }, []);

  // The footer link (or anything else) opens the same dialog.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(SPIN_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(SPIN_OPEN_EVENT, onOpen);
  }, []);

  const showing = state === "fresh" || state === "won";

  // One gentle wiggle on a first visit, a few seconds in, so the badge is
  // noticed without nagging. The CSS only animates it where motion is
  // welcome; the flag is written either way, so it never queues up for later.
  useEffect(() => {
    if (state !== "fresh") return;
    let seen = true;
    try {
      seen = localStorage.getItem(NUDGED_KEY) === "1";
    } catch {}
    if (seen) return;
    const timer = setTimeout(() => {
      setNudge(true);
      try {
        localStorage.setItem(NUDGED_KEY, "1");
      } catch {}
    }, NUDGE_DELAY);
    return () => clearTimeout(timer);
  }, [state]);

  // Step aside while the order buttons or the footer sit at the foot of the
  // screen. Only the bottom strip of the viewport counts, which is where the
  // badge is. Re-scanned per page, since the layout outlives navigation.
  useEffect(() => {
    if (!showing) return;
    const targets = document.querySelectorAll("[data-spin-clear]");
    if (!targets.length || typeof IntersectionObserver === "undefined") {
      setDucked(false);
      return;
    }
    const inStrip = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inStrip.add(e.target);
          else inStrip.delete(e.target);
        }
        setDucked(inStrip.size > 0);
      },
      { rootMargin: "-82% 0px 0px 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [showing, pathname]);

  const close = useCallback(() => setOpen(false), []);
  // A loss hides the badge for good (it is out of sight while the dialog is
  // open anyway); a win relabels it.
  const spun = useCallback((rec: SpinRecord) => setState(stateFor(rec)), []);

  const dismiss = () => {
    try {
      sessionStorage.setItem(HIDDEN_KEY, "1");
    } catch {}
    setState("hidden");
  };

  return (
    <>
      {showing && (
        <div
          inert={ducked}
          className={[
            "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex items-start transition-[translate,opacity] duration-200 sm:right-6",
            ducked ? "pointer-events-none translate-y-[160%] opacity-0" : "",
          ].join(" ")}
        >
          <button
            type="button"
            onClick={() => setOpen(true)}
            // Fetch the dialog's code as soon as intent shows, so it is
            // usually there by the time the click lands.
            onPointerEnter={loadDialog}
            onFocus={loadDialog}
            aria-haspopup="dialog"
            className={[
              "field-plate reg-plate banner flex items-center gap-2.5 rounded-full border-[3px] border-[var(--color-ink)] py-2.5 pl-2.5 pr-5 text-[0.82rem] uppercase leading-none sm:text-[0.88rem]",
              nudge ? styles.nudge : "",
            ].join(" ")}
          >
            <WheelMark />
            {state === "won" ? "Your code" : "Spin & Win"}
          </button>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Hide Spin & Win"
            className="-ml-2.5 -mt-2.5 grid size-8 place-items-center rounded-full border-[3px] border-[var(--hair)] bg-[var(--ground)] text-[var(--ink)]"
          >
            <X size={12} weight="bold" />
          </button>
        </div>
      )}
      {open && <SpinWheelDialog onClose={close} onSpun={spun} />}
    </>
  );
}
