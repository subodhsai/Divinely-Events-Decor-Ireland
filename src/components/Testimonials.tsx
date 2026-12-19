"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SITE, TESTIMONIALS } from "@/lib/site";
import { EASE, Lines, Reveal } from "./ui";

/** Long reviews step down in size so every quote stays comfortable to read. */
function quoteSize(len: number) {
  if (len < 80) return "text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.08]";
  if (len < 260) return "text-[clamp(1.6rem,2.7vw,2.55rem)] leading-[1.22]";
  return "text-[clamp(1.3rem,2vw,1.8rem)] leading-[1.35]";
}

export default function Testimonials() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = TESTIMONIALS.length;
  const t = TESTIMONIALS[i];

  const go = (next: number, focus = false) => {
    const k = (next + n) % n;
    setI(k);
    if (focus) tabs.current[k]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      go(i + 1, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(i - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      go(n - 1, true);
    }
  };

  const round =
    "grid h-12 w-12 place-items-center rounded-full border border-ivory/35 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-charcoal";

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="on-dark relative overflow-hidden bg-charcoal py-28 text-ivory sm:py-40"
    >
      <div className="mx-auto grid max-w-[1500px] grid-cols-12 gap-x-6 gap-y-16 px-6 sm:px-10 lg:px-16">
        <div className="col-span-12 lg:col-span-4">
          <Lines
            className="display text-[clamp(2.6rem,4.8vw,4.6rem)]"
            lines={["What our", { t: "clients say", italic: true }]}
          />
          <h2 id="reviews-title" className="sr-only">
            What our clients say
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[24rem] text-ivory/70">
              Hear from the people who trusted us with their most precious moments.
            </p>
          </Reveal>

          <div
            role="tablist"
            aria-label="Client reviews"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="mt-12 hidden flex-col lg:flex"
          >
            {TESTIMONIALS.map((x, k) => {
              const active = k === i;
              return (
                <button
                  key={x.name}
                  ref={(el) => {
                    tabs.current[k] = el;
                  }}
                  role="tab"
                  id={`tab-${k}`}
                  aria-selected={active}
                  aria-controls="review-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setI(k)}
                  className="group relative flex items-center gap-4 border-t border-ivory/15 py-4 text-left last:border-b"
                >
                  {active && (
                    <motion.span
                      layoutId="review-marker"
                      className="absolute -left-4 h-6 w-px bg-gold-soft"
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  )}
                  <span
                    className={`display text-[1.55rem] transition-[color,transform] duration-500 ease-[var(--ease-lux)] ${
                      active ? "translate-x-1 text-gold-soft" : "text-ivory/55 group-hover:text-ivory"
                    }`}
                  >
                    {x.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <div
            id="review-panel"
            role="tabpanel"
            aria-label={`Review by ${t.name}`}
            aria-live="polite"
            className="relative min-h-[22rem] sm:min-h-[26rem]"
          >
            <span aria-hidden className="display pointer-events-none absolute -left-2 -top-10 text-[9rem] leading-none text-gold/35 sm:-left-6 sm:text-[13rem]">
              &ldquo;
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={i}
                className="relative pt-14 sm:pt-20"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.65, ease: EASE }}
              >
                <blockquote className={`display ${quoteSize(t.text.length)}`}>{t.text}</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span aria-hidden className="h-px w-10 bg-gold-soft" />
                  <span className="label text-gold-soft">{t.name}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/15 pt-8">
            <div className="flex items-center gap-3">
              <button type="button" aria-label="Previous review" onClick={() => go(i - 1)} className={round}>
                <ChevronLeft size={20} strokeWidth={1.25} />
              </button>
              <button type="button" aria-label="Next review" onClick={() => go(i + 1)} className={round}>
                <ChevronRight size={20} strokeWidth={1.25} />
              </button>
              <p className="display ml-3 text-lg tabular-nums text-ivory/60">
                {i + 1} / {n}
              </p>
            </div>

            <a
              href={SITE.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border-b border-gold-soft pb-1.5 label text-gold-soft transition-colors hover:border-ivory hover:text-ivory"
            >
              Read more reviews on Google
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-500 ease-[var(--ease-lux)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
          <p className="mt-6 text-sm text-ivory/50">Reviews appear in our clients&rsquo; own words, as published on our website.</p>
        </div>
      </div>
    </section>
  );
}
