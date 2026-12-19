"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from "lucide-react";
import { PORTFOLIO, SITE } from "@/lib/site";
import { EASE, Lines, MaskImage, Reveal } from "./ui";

/* Vertical offsets give the columns their stagger (lg only) */
const OFFSETS: Record<number, string> = {
  1: "lg:mt-24",
  4: "lg:mt-10",
  7: "lg:mt-20",
  10: "lg:mt-8",
  13: "lg:mt-16",
};

function Walkthrough() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.45 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true));
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className="relative mb-3 break-inside-avoid overflow-hidden bg-charcoal sm:mb-6 lg:mt-6">
      <video
        ref={ref}
        className="aspect-[464/832] w-full object-cover"
        src="/video/hero.mp4"
        poster="/video/poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-label="A short walk-through of a styled reception"
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-charcoal/80 to-transparent p-4 pt-12 text-ivory">
        <span className="display display-italic text-lg">In motion</span>
      </figcaption>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-3.5 right-3.5 grid h-10 w-10 place-items-center rounded-full border border-ivory/60 bg-charcoal/40 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-charcoal"
      >
        {playing ? <Pause size={16} strokeWidth={1.5} /> : <Play size={16} strokeWidth={1.5} className="translate-x-px" />}
      </button>
    </figure>
  );
}

function Lightbox({
  index,
  dir,
  onClose,
  onMove,
}: {
  index: number;
  dir: number;
  onClose: () => void;
  onMove: (d: number) => void;
}) {
  const photo = PORTFOLIO[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onMove(1);
      else if (e.key === "ArrowLeft") onMove(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const order = [closeRef.current, prevRef.current, nextRef.current].filter(Boolean) as HTMLElement[];
        const i = order.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        order[(i + (e.shiftKey ? -1 : 1) + order.length) % order.length].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onMove]);

  const btn =
    "grid h-12 w-12 place-items-center rounded-full border border-ivory/35 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-charcoal";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio gallery"
      className="on-dark fixed inset-0 z-[90] flex flex-col bg-charcoal text-ivory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="display text-xl tabular-nums" aria-live="polite">
          {String(index + 1).padStart(2, "0")}
          <span className="text-ivory/50"> / {PORTFOLIO.length}</span>
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery" className={btn}>
          <X size={20} strokeWidth={1.25} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24">
        <button
          ref={prevRef}
          type="button"
          aria-label="Previous image"
          onClick={(e) => {
            e.stopPropagation();
            onMove(-1);
          }}
          className={`${btn} absolute left-3 z-10 sm:left-8`}
        >
          <ChevronLeft size={22} strokeWidth={1.25} />
        </button>

        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            className="flex h-full w-full items-center justify-center"
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 70, scale: 0.97 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: d * -70, scale: 0.97 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) onMove(1);
              else if (info.offset.x > 80) onMove(-1);
            }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.w}
              height={photo.h}
              sizes="(min-width: 1024px) 70vw, 100vw"
              priority
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              className="max-h-full w-auto max-w-full select-none object-contain"
            />
          </motion.div>
        </AnimatePresence>

        <button
          ref={nextRef}
          type="button"
          aria-label="Next image"
          onClick={(e) => {
            e.stopPropagation();
            onMove(1);
          }}
          className={`${btn} absolute right-3 z-10 sm:right-8`}
        >
          <ChevronRight size={22} strokeWidth={1.25} />
        </button>
      </div>

      <p className="px-6 py-4 text-center text-sm text-ivory/65" onClick={(e) => e.stopPropagation()}>
        {photo.alt}
      </p>
    </motion.div>
  );
}

export default function Work() {
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const trigger = useRef<HTMLElement | null>(null);

  const show = (i: number, el: HTMLElement) => {
    trigger.current = el;
    setDir(1);
    setOpen(i);
  };
  const close = useCallback(() => setOpen(null), []);

  // Return focus to the thumbnail that opened the gallery once it has closed
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open !== null) wasOpen.current = true;
    else if (wasOpen.current) {
      wasOpen.current = false;
      trigger.current?.focus();
    }
  }, [open]);
  const move = useCallback((d: number) => {
    setDir(d);
    setOpen((i) => (i === null ? i : (i + d + PORTFOLIO.length) % PORTFOLIO.length));
  }, []);

  return (
    <section id="work" aria-labelledby="work-title" className="bg-ivory py-28 sm:py-40">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <Lines
              className="display text-[clamp(3.2rem,8vw,7.5rem)] text-charcoal"
              lines={["Our", { t: "Work", italic: true }]}
            />
            <h2 id="work-title" className="sr-only">
              Our Work
            </h2>
          </div>
          <Reveal className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.15}>
            <p className="text-muted">
              Our portfolio of luxurious weddings and events, each uniquely crafted to tell a beautiful story.
            </p>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 border-b border-charcoal pb-1.5 label text-charcoal transition-colors hover:border-gold-deep hover:text-gold-deep"
            >
              More on Instagram
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-500 ease-[var(--ease-lux)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 columns-2 gap-3 sm:gap-6 lg:mt-24 lg:columns-3 lg:gap-8">
          {PORTFOLIO.map((ph, i) => (
            <div key={ph.src} className={`mb-3 break-inside-avoid sm:mb-6 lg:mb-8 ${OFFSETS[i] ?? ""}`}>
              <button
                type="button"
                onClick={(e) => show(i, e.currentTarget)}
                aria-label={`Open image ${i + 1} of ${PORTFOLIO.length}: ${ph.alt}`}
                className="group relative block w-full cursor-zoom-in text-left"
              >
                <MaskImage
                  photo={ph}
                  sizes="(min-width: 1024px) 30vw, 48vw"
                  className="w-full"
                  imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.05]"
                  ratio
                  parallax={3}
                  direction={i % 2 ? "up" : "down"}
                  delay={(i % 3) * 0.08}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute bottom-4 left-4 flex translate-y-2 items-center gap-2 text-ivory opacity-0 transition-[opacity,transform] duration-700 ease-[var(--ease-lux)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  >
                    <Maximize2 size={15} strokeWidth={1.5} />
                    <span className="label">View</span>
                  </span>
                </MaskImage>
              </button>
            </div>
          ))}
          <Walkthrough />
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox index={open} dir={dir} onClose={close} onMove={move} />}
      </AnimatePresence>
    </section>
  );
}
