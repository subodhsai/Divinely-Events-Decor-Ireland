"use client";

import Image from "next/image";
import { useRef, type ComponentProps, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Photo } from "@/lib/site";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Honour prefers-reduced-motion across the whole app (transforms off, opacity kept). */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ------------------------------------------------------------------ */
/* Headline: each line rises out of its own mask                       */
/* ------------------------------------------------------------------ */

export type Line = string | { t: string; italic?: boolean };

export function Lines({
  lines,
  className = "",
  delay = 0,
  stagger = 0.11,
  duration = 1.1,
  inView = true,
  start = true,
  as = "h2",
}: {
  lines: Line[];
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  /** animate when scrolled into view (default) or immediately on `start` */
  inView?: boolean;
  start?: boolean;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const Tag = motion[as];
  const reduce = useReducedMotion();
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } }
    : { animate: start ? "show" : "hide" };
  return (
    <Tag
      className={className}
      initial="hide"
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {lines.map((ln, i) => {
        const l = typeof ln === "string" ? { t: ln } : ln;
        return (
          <span key={i} className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
            <motion.span
              className={`block will-change-transform ${l.italic ? "display-italic" : ""}`}
              variants={{
                hide: reduce ? { opacity: 0 } : { y: "112%" },
                show: reduce ? { opacity: 1 } : { y: "0%" },
              }}
              transition={{ duration, ease: EASE }}
            >
              {l.t}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Simple scroll reveal for body copy                                  */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
  as = "div",
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p";
} & Omit<ComponentProps<typeof motion.div>, "children" | "className">) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Parallax helper                                                    */
/* ------------------------------------------------------------------ */

export function useParallax(amount: number): [React.RefObject<HTMLDivElement | null>, MotionValue<string>] {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = reduce ? 0 : amount;
  const y = useTransform(scrollYProgress, [0, 1], [`${-a}%`, `${a}%`]);
  return [ref, y];
}

/* ------------------------------------------------------------------ */
/* Image with mask reveal + optional parallax                          */
/* ------------------------------------------------------------------ */

export function MaskImage({
  photo,
  sizes,
  className = "",
  imgClassName = "",
  parallax = 0,
  priority = false,
  direction = "up",
  delay = 0,
  position,
  ratio,
  children,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  imgClassName?: string;
  parallax?: number;
  priority?: boolean;
  direction?: "up" | "left" | "right" | "down";
  delay?: number;
  position?: string;
  /** fix the box to the photo's natural proportions */
  ratio?: boolean;
  children?: ReactNode;
}) {
  const [ref, y] = useParallax(parallax);
  const hidden = {
    up: "inset(100% 0% 0% 0%)",
    down: "inset(0% 0% 100% 0%)",
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
  }[direction];
  return (
    <motion.div
      ref={ref}
      className={`${/(^|\s)absolute(\s|$)/.test(className) ? "" : "relative"} overflow-hidden ${className}`}
      style={ratio ? { aspectRatio: `${photo.w} / ${photo.h}` } : undefined}
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.4, ease: EASE, delay }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ y }}
        initial={{ scale: 1.22 }}
        whileInView={{ scale: parallax ? 1 + parallax / 50 : 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: EASE, delay }}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imgClassName}`}
          style={position ? { objectPosition: position } : undefined}
        />
      </motion.div>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Button / link                                                       */
/* ------------------------------------------------------------------ */

type Variant = "solid" | "outline" | "light" | "ghost-light";

const VARIANTS: Record<Variant, string> = {
  solid: "bg-charcoal text-ivory border-charcoal [--sweep:var(--color-gold-deep)]",
  outline: "bg-transparent text-charcoal border-charcoal/70 hover:text-ivory [--sweep:var(--color-charcoal)]",
  light: "bg-ivory text-charcoal border-ivory [--sweep:var(--color-gold-soft)]",
  "ghost-light":
    "bg-transparent text-ivory border-ivory/60 hover:text-charcoal [--sweep:var(--color-ivory)]",
};

export function Button({
  href,
  children,
  variant = "solid",
  arrow = true,
  className = "",
  ...rest
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
} & Omit<ComponentProps<"button">, "children" | "className">) {
  const cls = `group relative inline-flex items-center justify-center gap-3 overflow-hidden border px-7 py-4 label transition-colors duration-500 ease-[var(--ease-lux)] active:scale-[0.98] ${VARIANTS[variant]} ${className}`;
  const inner = (
    <>
      <span
        aria-hidden
        className="absolute inset-0 origin-left scale-x-0 bg-[var(--sweep)] transition-transform duration-500 ease-[var(--ease-lux)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
      <span className="relative z-10">{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden
          size={15}
          strokeWidth={1.5}
          className="relative z-10 transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-x-1"
        />
      )}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  );
}

/** A thin gold rule that draws itself on view. */
export function Rule({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "dark" | "hair";
}) {
  const bg = { gold: "bg-gold", dark: "bg-gold-soft/60", hair: "bg-hairline" }[tone];
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left ${bg} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE }}
    />
  );
}
