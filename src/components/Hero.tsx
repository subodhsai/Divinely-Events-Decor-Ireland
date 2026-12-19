"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { PHOTOS } from "@/lib/site";
import { Button, EASE, Lines } from "./ui";

const HeroPetals = dynamic(() => import("./HeroPetals"), { ssr: false });

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [petals, setPetals] = useState(false);
  const [inView, setInView] = useState(true);

  // Scroll: image drifts slower than the page, copy lifts and fades
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const insetY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-22%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Pointer: a restrained perspective shift between the two photographic layers
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 20, mass: 0.6 });
  const bgX = useTransform(sx, (v) => v * -14);
  const bgYp = useTransform(sy, (v) => v * -10);
  const inX = useTransform(sx, (v) => v * 22);
  const inYp = useTransform(sy, (v) => v * 16);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.02 });
    io.observe(el);

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const capable =
      window.matchMedia("(min-width: 900px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !conn?.saveData;
    const id = capable ? window.setTimeout(() => setPetals(true), 2600) : undefined;
    return () => {
      io.disconnect();
      if (id) window.clearTimeout(id);
    };
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="on-dark relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-charcoal text-ivory"
    >
      {/* Entrance curtain — pure CSS so it can never trap the page if JS is slow */}
      <div className="curtain" aria-hidden>
        <Image src="/images/logo-monogram.png" alt="" width={447} height={559} className="curtain-mark" priority />
      </div>

      {/* Layer 1: the photograph */}
      <motion.div className="absolute -inset-[6%]" style={{ y: bgY, x: bgX }}>
        <motion.div
          className="absolute inset-0"
          style={{ y: bgYp }}
          initial={{ scale: 1.28 }}
          animate={{ scale: reduce ? 1.04 : 1.06 }}
          transition={{ duration: reduce ? 0 : 3.2, ease: EASE, delay: 0.6 }}
        >
          <Image
            src="/images/draped-arch-florals-4k.jpg"
            alt={PHOTOS.draped.alt}
            fill
            priority
            quality={90}
            sizes="112vw"
            className="object-cover object-[50%_32%]"
          />
        </motion.div>
      </motion.div>

      {/* Overlay: warm charcoal, heaviest where the type sits */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(28_25_22/0.88)_0%,rgb(28_25_22/0.5)_38%,rgb(28_25_22/0.18)_70%,rgb(28_25_22/0.4)_100%)] md:bg-[linear-gradient(100deg,rgb(28_25_22/0.8)_0%,rgb(28_25_22/0.52)_40%,rgb(28_25_22/0.1)_75%),linear-gradient(to_top,rgb(28_25_22/0.6)_0%,transparent_45%)]"
      />
      <div className="grain absolute inset-0" aria-hidden />

      {/* Layer 2: arched photograph floating in front (desktop) */}
      <motion.div
        aria-hidden
        className="absolute bottom-[12%] right-[7%] hidden w-[min(25vw,22rem)] md:block lg:right-[9%]"
        style={{ y: insetY }}
      >
        <motion.div style={{ x: inX, y: inYp }}>
          <motion.div
            className="relative aspect-[3/4.3]"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, ease: EASE, delay: 2.0 }}
          >
            <div className="arch absolute inset-0 overflow-hidden shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
              <Image
                src={PHOTOS.tulips.src}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 0px"
                className="object-cover"
              />
            </div>
            <div className="arch pointer-events-none absolute -inset-3 border border-gold-soft/55" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* 3D petals, only on capable desktops, only while visible */}
      {petals && (
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden>
          <HeroPetals active={inView} />
        </div>
      )}

      {/* Gold keyline */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-3 border border-gold-soft/30 sm:inset-5"
        initial={{ clipPath: "inset(0 100% 100% 0)" }}
        animate={{ clipPath: "inset(0 0% 0% 0)" }}
        transition={{ duration: 2.2, ease: EASE, delay: 1.6 }}
      />

      {/* Copy */}
      <motion.div
        className="relative z-20 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-14 pt-28 sm:px-10 md:pb-20 lg:px-16"
        style={{ y: copyY, opacity: copyOpacity }}
      >
        <Lines
          as="h1"
          inView={false}
          delay={1.55}
          stagger={0.16}
          duration={1.4}
          className="display text-[clamp(2.7rem,5.9vw,6.4rem)] text-ivory"
          lines={["Where Every Celebration", { t: "Becomes Extraordinary.", italic: true }]}
        />

        <motion.p
          className="mt-7 max-w-[30rem] text-[1.0625rem] leading-relaxed text-ivory/85 sm:text-lg"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 2.15 }}
        >
          Luxury wedding styling and bespoke event decor, thoughtfully created around your story.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 2.3 }}
        >
          <Button href="/work" variant="light">
            Explore our work
          </Button>
          <Button href="/enquire" variant="ghost-light">
            Begin your story
          </Button>
        </motion.div>

        <motion.a
          href="/story"
          className="absolute bottom-8 right-6 hidden items-center gap-3 text-[0.6875rem] tracking-[0.2em] text-ivory/70 uppercase sm:flex md:right-10 lg:right-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1 }}
          aria-label="Scroll to our story"
        >
          <span className="[writing-mode:vertical-rl]">Scroll</span>
          <span className="relative block h-14 w-px overflow-hidden bg-ivory/25">
            <span className="scroll-cue absolute inset-x-0 top-0 h-6 bg-gold-soft" />
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
