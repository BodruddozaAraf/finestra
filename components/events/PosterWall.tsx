"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import type { Sponsorship } from "@/lib/events";

/** Each poster's lean as it hangs; it straightens when picked up. */
const LEAN = [-2.4, 1.7, -1.1, 2.5, -1.8, 1.2, -2.7, 2.1, -0.9, 1.5];

/**
 * The posters the hosts made, pasted up as they arrive in view: each drops
 * onto the wall and settles at a lean under a strip of yellow tape. Picking
 * one opens it large with the details, and the arrow keys walk the wall.
 */
export function PosterWall({ items }: { items: Sponsorship[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const step = useCallback(
    (d: number) =>
      setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = open === null ? null : items[open];

  return (
    <>
      <ul className="columns-2 gap-5 sm:gap-7 md:columns-3 lg:columns-4">
        {items.map((s, i) => (
          <motion.li
            key={s.poster.src}
            className="mb-8 break-inside-avoid pt-3 sm:mb-10"
            initial={{ opacity: 0, y: -48, scale: 1.08 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{
              type: "spring",
              stiffness: 170,
              damping: 15,
              delay: (i % 4) * 0.09,
            }}
          >
            <button
              type="button"
              onClick={() => show(i)}
              style={{ "--lean": `${LEAN[i % LEAN.length]}deg` } as React.CSSProperties}
              className="tin-plate group relative block w-full rotate-[var(--lean)] border-[3px] border-[var(--hair)] p-2 text-left shadow-[5px_5px_0_0_var(--color-plate)] transition-[rotate,translate,box-shadow] duration-300 ease-[var(--ease-paint)] hover:-translate-y-1 hover:rotate-0 hover:shadow-[9px_9px_0_0_var(--color-plate)] focus-visible:rotate-0 sm:p-3"
            >
              <span
                aria-hidden
                className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 -rotate-3 border-2 border-[var(--color-ink)] bg-[var(--color-plate)]"
              />
              <Image
                src={s.poster.src}
                alt={`${s.host}'s poster naming Finestra ${s.role.toLowerCase()} for ${s.event}`}
                width={s.poster.width}
                height={s.poster.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="block h-auto w-full"
              />
              <span className="mt-3 block px-1">
                <span className="banner block text-[0.72rem] uppercase leading-tight sm:text-[0.8rem]">
                  {s.role}
                </span>
                <span className="mt-1 block text-[0.92rem] font-semibold leading-snug sm:text-[1rem]">
                  {s.event}
                </span>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={current ? `${current.event} poster` : "Poster"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[min(1040px,calc(100vw-2rem))] max-h-[calc(100svh-2rem)] overflow-auto border-[3px] border-[var(--color-ink)] bg-[var(--color-tin)] p-0 text-[var(--color-ink)] shadow-[10px_10px_0_0_var(--color-plate)] backdrop:bg-[var(--color-ink)]"
      >
        {current && (
          <div className="grid md:grid-cols-[1.15fr_1fr]">
            <div className="flex items-center justify-center border-b-[3px] border-[var(--color-ink)] p-4 md:border-r-[3px] md:border-b-0 md:p-6">
              <motion.div
                key={current.poster.src}
                initial={{ opacity: 0, rotate: -3, scale: 0.94 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="w-full"
              >
                <Image
                  src={current.poster.src}
                  alt={`${current.host}'s poster naming Finestra ${current.role.toLowerCase()} for ${current.event}`}
                  width={current.poster.width}
                  height={current.poster.height}
                  sizes="(min-width: 768px) 560px, 92vw"
                  className="mx-auto block h-auto max-h-[62svh] w-full max-w-[600px] object-contain md:max-h-[78svh]"
                />
              </motion.div>
            </div>
            <div className="field-plate flex flex-col p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="banner text-[0.85rem] tabular-nums">
                  {String((open ?? 0) + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => dialog.current?.close()}
                  aria-label="Close"
                  className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-[var(--color-ink)] bg-[var(--color-tin)]"
                >
                  <X size={20} weight="bold" aria-hidden />
                </button>
              </div>
              <p className="banner mt-8 text-[0.85rem] uppercase">{current.role}</p>
              <h3 className="banner mt-3 text-balance text-[2rem] leading-[0.98] tracking-[-0.02em] sm:text-[2.6rem]">
                {current.event}
              </h3>
              <p className="mt-4 text-[1.05rem] leading-relaxed">
                Hosted by {current.host}
                {current.when ? `, ${current.when}` : ""}.
              </p>
              <div className="mt-auto flex gap-3 pt-10">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous poster"
                  className="reg-plate grid h-12 w-12 place-items-center rounded-full border-[3px] border-[var(--color-ink)] bg-[var(--color-tin)] [--reg:var(--color-ink)]"
                >
                  <ArrowLeft size={20} weight="bold" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next poster"
                  className="reg-plate grid h-12 w-12 place-items-center rounded-full border-[3px] border-[var(--color-ink)] bg-[var(--color-tin)] [--reg:var(--color-ink)]"
                >
                  <ArrowRight size={20} weight="bold" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
