"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "@phosphor-icons/react/dist/ssr";
import { Lozenge, LozengeLink } from "@/components/ui/Lozenge";
import { copyWithToast } from "@/components/ui/Toast";
import { OUTBOUND, whatsappHref } from "@/lib/contact";
import {
  SEGMENTS,
  SPIN_TERMS,
  claimMessage,
  landingRotation,
  makeCode,
  oddsLine,
  pickSegment,
  readSpin,
  writeSpin,
  type SpinRecord,
} from "@/lib/spin";
import { SpinWheelFace } from "./SpinWheelFace";

/**
 * The Spin & Win dialog. Loaded only when the trigger is pressed, so none of
 * this reaches a visitor who never opens it.
 *
 * A hand-built modal rather than <dialog>: a native modal sits in the top
 * layer, above everything, and would cover the toast that "Copy code" shows.
 * So the focus trap, Escape, scroll lock and focus return are done here.
 */

const SPIN_MS = 4600;
const COUNT = SEGMENTS.length;

/** Crypto-backed, so the draw is not guessable from Math.random's state. */
const random = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;

/** The resting angle that shows a past result: its segment's middle under the pointer. */
const restingOn = (index: number) => -(index + 0.5) * (360 / COUNT);

export default function SpinWheelDialog({
  onClose,
  onSpun,
}: {
  onClose: () => void;
  /** Told when a spin is recorded, so the trigger can change its label. */
  onSpun: (rec: SpinRecord) => void;
}) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);

  // Read once on open: a device that has spun sees its result, not a wheel.
  const [record, setRecord] = useState<SpinRecord | null>(() => readSpin());
  const [rotation, setRotation] = useState(() => {
    const past = record ? SEGMENTS.findIndex((s) => s.id === record.segmentId) : -1;
    return past === -1 ? 0 : restingOn(past);
  });
  const [spinning, setSpinning] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);

  // Focus into the panel, trap Tab inside it, close on Escape, lock the page
  // behind, and hand focus back to whatever opened the dialog.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    panel.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const focusable = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === panel.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && at === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [onClose]);

  const spin = () => {
    if (record || spinning) return;
    const index = pickSegment(SEGMENTS, random);
    const seg = SEGMENTS[index];
    const rec: SpinRecord = {
      segmentId: seg.id,
      code: seg.codePrefix ? makeCode(seg.codePrefix, random) : undefined,
      at: Date.now(),
    };
    // Written before the wheel turns, so closing or reloading mid-spin does
    // not buy a second go.
    writeSpin(rec);
    setSpinning(true);
    setRotation(landingRotation(index, COUNT, random, rotation, reduced ? 0 : 5));
    window.setTimeout(
      () => {
        setSpinning(false);
        setRecord(rec);
        onSpun(rec);
      },
      reduced ? 250 : SPIN_MS + 150,
    );
  };

  const segment = record ? SEGMENTS.find((s) => s.id === record.segmentId) : undefined;
  const won = Boolean(segment?.prize && record?.code);

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/65 sm:items-center sm:p-6">
      {/* The scrim closes it too, as anyone would expect of a modal. */}
      <div aria-hidden className="absolute inset-0" onClick={onClose} />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="field-plate relative max-h-dvh w-full overflow-y-auto border-[3px] border-[var(--color-ink)] px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] outline-none sm:max-w-[440px] sm:px-7 sm:pb-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="hand text-[1.9rem] leading-none">Feeling lucky?</p>
            <h2 id={titleId} className="banner mt-1 text-[1.6rem] uppercase leading-none">
              Spin &amp; Win
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Spin & Win"
            className="grid size-10 shrink-0 place-items-center rounded-full border-[3px] border-[var(--color-ink)] bg-[var(--color-tin)]"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* The wheel. Square and sized up front, so nothing shifts as it
            loads or when the result appears beneath it. */}
        <div className="relative mx-auto mt-5 aspect-square w-full max-w-[300px]">
          <div
            className="size-full rounded-full bg-[var(--color-ink)] shadow-[6px_6px_0_0_var(--color-tin)]"
            style={{
              transform: `rotate(${rotation}deg)`,
              // A long ease-out: quick off the mark, a slow crawl into the
              // last segment. Reduced motion skips it (globals.css also cuts
              // every transition to nothing for them).
              transition:
                spinning && !reduced
                  ? `transform ${SPIN_MS}ms cubic-bezier(0.12, 0.7, 0.1, 1)`
                  : "none",
            }}
          >
            <SpinWheelFace segments={SEGMENTS} />
          </div>
          {/* The pointer, fixed at the top, pointing down into the wheel. */}
          <svg
            viewBox="0 0 30 34"
            aria-hidden
            className="absolute left-1/2 top-0 w-[30px] -translate-x-1/2 -translate-y-[38%]"
          >
            <path
              d="M3 3 H27 L15 31 Z"
              style={{ fill: "var(--color-plate)", stroke: "var(--color-ink)" }}
              strokeWidth={3}
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* The result, announced when it lands. */}
        <div aria-live="polite" className="mt-6 min-h-[8.5rem]">
          {!record && (
            <div className="flex flex-col items-center gap-3 text-center">
              <Lozenge
                type="button"
                onClick={spin}
                disabled={spinning}
                className="w-full max-w-[260px] py-4 text-[0.95rem] disabled:cursor-wait"
              >
                {spinning ? "Spinning…" : "Spin"}
              </Lozenge>
              <p className="text-[0.88rem] opacity-80">One spin. Good luck.</p>
            </div>
          )}

          {record && won && segment && record.code && (
            <div className="text-center">
              <p className="hand text-[2rem] leading-none">You won!</p>
              <p className="banner mt-1 text-[1.5rem] uppercase leading-none">
                {segment.prize}
              </p>
              <p className="mt-3 text-[0.9rem]">Your code</p>
              <p className="banner mx-auto mt-1 w-fit border-[3px] border-[var(--color-ink)] bg-[var(--color-tin)] px-4 py-2 text-[1.35rem] tracking-[0.06em] select-all">
                {record.code}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <LozengeLink
                  href={whatsappHref(claimMessage(segment.prize!, record.code))}
                  tone="ink"
                  className="px-2 py-4 text-[0.74rem]"
                  {...OUTBOUND}
                >
                  Claim on WhatsApp
                </LozengeLink>
                <Lozenge
                  type="button"
                  tone="ink"
                  className="px-2 py-4 text-[0.74rem]"
                  onClick={() => {
                    copyWithToast(record.code!, "Code copied");
                    // Also said in the dialog: a screen reader may not voice
                    // the toast while this modal has its attention.
                    setCopied(true);
                  }}
                >
                  {copied ? "Copied" : "Copy code"}
                </Lozenge>
              </div>
              <p className="mt-3 text-[0.82rem] opacity-80">
                Send the code with your order. The shop applies it when it
                confirms.
              </p>
            </div>
          )}

          {record && !won && (
            <div className="text-center">
              <p className="hand text-[2rem] leading-none">Better luck next time</p>
              <p className="mx-auto mt-3 max-w-[32ch] text-[0.92rem] leading-relaxed">
                No prize on this spin. The shelf is still worth a look.
              </p>
              {/* Closing on the way, since the layout (and this dialog) stay
                  mounted across the navigation. */}
              <div className="mt-4 flex justify-center" onClick={onClose}>
                <LozengeLink href="/products" tone="ink" className="py-4">
                  Shop the shelf
                </LozengeLink>
              </div>
            </div>
          )}
        </div>

        <p className="mt-5 border-t-[3px] border-[var(--color-ink)] pt-3 text-[0.78rem] leading-snug opacity-80">
          {SPIN_TERMS}
          <br />
          {oddsLine()}
        </p>
      </div>
    </div>,
    document.body,
  );
}
