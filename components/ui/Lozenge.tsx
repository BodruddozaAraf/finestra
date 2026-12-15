import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";

/**
 * Three tones, all keylined and all with the same press.
 *
 * "field" is the yellow plate with black lettering: the main action.
 * "ink" is the black plate, for use on a yellow field.
 * "tin" is the white plate, for the lesser of two actions.
 *
 * Each takes its registration offset (--btn-reg) from the scope it sits in, so
 * the misregistered plate is always one that shows.
 */

type Tone = "ink" | "field" | "tin";

const base =
  "reg-plate [--reg:var(--btn-reg)] banner inline-flex items-center justify-center whitespace-nowrap rounded-full border-[3px] border-[var(--hair)] px-6 py-3 text-[0.8rem] uppercase leading-none tracking-[0.02em]";

const tones: Record<Tone, string> = {
  ink: "bg-[var(--ink)] text-[var(--ground)]",
  field: "bg-[var(--color-plate)] text-[var(--color-ink)]",
  tin: "bg-[var(--color-tin)] text-[var(--color-ink)]",
};

export function Lozenge({
  children,
  tone = "ink",
  className = "",
  ...rest
}: { children: ReactNode; tone?: Tone } & ComponentProps<"button">) {
  return (
    <button className={`${base} ${tones[tone]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function LozengeLink({
  children,
  href,
  tone = "ink",
  className = "",
  ...rest
}: {
  children: ReactNode;
  href: string;
  tone?: Tone;
  className?: string;
} & Pick<ComponentProps<"a">, "target" | "rel">) {
  return (
    <Link
      href={href}
      className={`${base} ${tones[tone]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
