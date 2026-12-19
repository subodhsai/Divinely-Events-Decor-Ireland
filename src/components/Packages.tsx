"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DISCLOSURES, EXTRAS, PACKAGES, type Pkg } from "@/lib/site";
import { EASE, Lines, Reveal, Rule } from "./ui";

/** Perspective tilt that follows the pointer. Off for touch and reduced motion. */
function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 18, mass: 0.5 });
  const sry = useSpring(ry, { stiffness: 140, damping: 18, mass: 0.5 });

  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 11);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className={`[perspective:900px] ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <motion.div ref={ref} style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </div>
  );
}

function Plate({ pkg, featured, index }: { pkg: Pkg; featured?: boolean; index: number }) {
  const dark = !!featured;
  const choose = () => window.dispatchEvent(new CustomEvent("enquire:package", { detail: pkg }));

  return (
    <motion.article
      aria-labelledby={`pkg-${pkg.n}`}
      className={`relative flex flex-col ${
        dark
          ? "on-dark z-10 bg-charcoal px-7 pb-12 pt-16 text-ivory shadow-[0_50px_90px_-40px_rgb(28_25_22/0.55)] sm:px-10 lg:-mt-14 lg:px-9 xl:px-12"
          : "bg-cream px-7 pb-12 pt-12 text-ink ring-1 ring-hairline sm:px-10 lg:px-8 xl:px-10"
      }`}
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, ease: EASE, delay: index * 0.12 }}
    >
      {pkg.badge && (
        <p className="label absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-gold-soft px-5 py-2.5 text-charcoal">
          {pkg.badge}
        </p>
      )}

      <p className={`display display-italic text-lg ${dark ? "text-gold-soft" : "text-gold-deep"}`}>
        Package {pkg.n}
      </p>

      <Tilt className="mt-6">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem]">
          <div className="arch group absolute inset-0 overflow-hidden">
            <Image
              src={pkg.image.src}
              alt={pkg.image.alt}
              fill
              sizes="(min-width: 1024px) 26vw, 80vw"
              className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
            />
          </div>
          <div
            aria-hidden
            className={`arch pointer-events-none absolute -inset-2.5 border ${
              dark ? "border-gold-soft/60" : "border-gold/50"
            }`}
            style={{ transform: "translateZ(30px)" }}
          />
        </div>
      </Tilt>

      <h3 id={`pkg-${pkg.n}`} className="display mt-10 text-[clamp(2rem,2.6vw,2.6rem)] leading-[1.05]">
        {pkg.name}
      </h3>

      <p className="mt-6 flex items-end gap-3">
        {pkg.prefix && (
          <span className={`display display-italic pb-2 text-xl ${dark ? "text-gold-soft" : "text-gold-deep"}`}>
            {pkg.prefix}
          </span>
        )}
        <span
          className={`display text-[clamp(3.2rem,4.6vw,4.6rem)] leading-none tabular-nums ${
            dark ? "text-gold-soft" : "text-charcoal"
          }`}
        >
          {pkg.price}
        </span>
      </p>

      <ul className={`mt-8 border-t ${dark ? "border-ivory/20" : "border-hairline"}`}>
        {pkg.features.map((f) => (
          <li
            key={f}
            className={`flex gap-3 border-b py-3 text-[0.975rem] leading-snug ${
              dark ? "border-ivory/12 text-ivory/90" : "border-hairline text-muted"
            }`}
          >
            <span
              aria-hidden
              className={`mt-[0.5em] h-1.5 w-1.5 shrink-0 rotate-45 border ${dark ? "border-gold-soft" : "border-gold"}`}
            />
            {f}
          </li>
        ))}
      </ul>

      <Link prefetch={false}
        href="/enquire"
        onClick={choose}
        className={`group mt-10 inline-flex items-center gap-2 self-start border-b pb-1.5 label transition-colors duration-500 ${
          dark
            ? "border-gold-soft text-gold-soft hover:border-ivory hover:text-ivory"
            : "border-charcoal text-charcoal hover:border-gold-deep hover:text-gold-deep"
        }`}
      >
        Enquire about this package
        <ArrowUpRight
          size={15}
          strokeWidth={1.5}
          aria-hidden
          className="transition-transform duration-500 ease-[var(--ease-lux)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>
    </motion.article>
  );
}

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="bg-champagne/45 py-28 sm:py-40">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <Lines
            className="display text-[clamp(3rem,7.4vw,6.8rem)] text-charcoal"
            lines={["Wedding", { t: "Packages", italic: true }]}
          />
          <h2 id="packages-title" className="sr-only">
            Wedding Packages
          </h2>
          <Reveal delay={0.15}>
            <p className="display display-italic mt-6 text-2xl text-gold-deep">
              Celebrate your love story with us.
            </p>
          </Reveal>
          <Rule className="mx-auto mt-10 w-24" />
        </div>

        <div className="mt-24 grid grid-cols-1 items-start gap-16 sm:gap-20 lg:mt-32 lg:grid-cols-3 lg:gap-7 xl:gap-10">
          {PACKAGES.map((p, i) => (
            <Plate key={p.n} pkg={p} index={i} featured={p.badge !== undefined} />
          ))}
        </div>

        {/* Extras + disclosures */}
        <div className="mt-28 grid grid-cols-1 gap-16 lg:mt-36 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-6">
            <Lines
              className="display text-[clamp(2rem,3.4vw,3.2rem)] text-charcoal"
              lines={[{ t: "Optional extras", italic: true }]}
              as="h3"
            />
            <dl className="mt-8">
              {EXTRAS.map((x, i) => (
                <Reveal key={x.name} delay={i * 0.07} y={10}>
                  <div className="flex items-baseline gap-3 border-b border-hairline py-4">
                    <dt className="display text-[1.35rem] text-charcoal sm:text-[1.5rem]">{x.name}</dt>
                    <span
                      aria-hidden
                      className="mb-1.5 min-w-6 flex-1 border-b border-dotted border-charcoal/35"
                    />
                    <dd className="display whitespace-nowrap text-[1.35rem] tabular-nums text-gold-deep sm:text-[1.5rem]">
                      {x.price}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>

          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
            <aside aria-labelledby="booking-notes" className="relative border border-gold/60 p-8 sm:p-10">
              <span aria-hidden className="absolute -inset-[7px] border border-gold/25" />
              <h3 id="booking-notes" className="display display-italic text-2xl text-charcoal">
                Before you book
              </h3>
              <ul className="mt-5 space-y-5 text-ink">
                {DISCLOSURES.map((d, i) => (
                  <li key={d} className={i === 0 ? "display text-[1.35rem] leading-snug" : "text-muted"}>
                    {d}
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
