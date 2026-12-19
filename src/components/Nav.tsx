"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { EASE } from "./ui";

const SECTION_FOR: Record<string, string> = {
  "/": "top",
  "/story": "story",
  "/services": "services",
  "/packages": "packages",
  "/work": "work",
  "/contact": "contact",
};

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 48));

  // Active section
  useEffect(() => {
    const ids = Object.values(SECTION_FOR);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Menu: scroll lock, Esc, focus management
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const opener = openRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 2.1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ease-[var(--ease-lux)] ${
          scrolled && !open
            ? "bg-ivory text-charcoal shadow-[0_1px_0_var(--color-hairline)]"
            : open
              ? "bg-transparent text-ivory"
              : "bg-transparent text-ivory"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-[1600px] items-center justify-between px-5 transition-[height] duration-500 ease-[var(--ease-lux)] sm:px-8 lg:px-12 ${
            solid ? "h-16 lg:h-[4.5rem]" : "h-20 lg:h-24"
          }`}
        >
          <Link prefetch={false} href="/" className="flex items-center gap-3" aria-label={`${SITE.short} — home`}>
            <Image
              src="/images/logo-monogram.png"
              alt=""
              width={447}
              height={559}
              className={`w-auto transition-[height] duration-500 ease-[var(--ease-lux)] ${solid ? "h-9" : "h-11"}`}
              priority
            />
            <span className="display text-[1.35rem] leading-none tracking-[-0.01em] sm:text-2xl">
              Divinely <span className="display-italic">Events</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-9 xl:flex">
            {NAV.map((n) => {
              const isActive = SECTION_FOR[n.href] === active;
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    aria-current={isActive ? "true" : undefined}
                    className="group relative block py-2 text-[0.8125rem] tracking-[0.04em]"
                  >
                    {n.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-[var(--ease-lux)] ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4">
            <Link prefetch={false}
              href="/enquire"
              className={`group relative hidden overflow-hidden border px-6 py-3 label transition-colors duration-500 ease-[var(--ease-lux)] sm:inline-flex ${
                scrolled
                  ? "border-charcoal bg-charcoal text-ivory hover:text-charcoal"
                  : "border-ivory/70 text-ivory hover:text-charcoal"
              }`}
            >
              <span
                aria-hidden
                className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[var(--ease-lux)] group-hover:scale-y-100 ${
                  scrolled ? "bg-gold-soft" : "bg-ivory"
                }`}
              />
              <span className="relative">Enquire Now</span>
            </Link>
            <button
              ref={openRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-mr-2 p-2 xl:hidden"
            >
              <Menu size={26} strokeWidth={1.25} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark fixed inset-0 z-[60] flex flex-col bg-charcoal px-6 pb-8 pt-5 text-ivory sm:px-10"
            initial={{ clipPath: "circle(0px at calc(100% - 2rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0px at calc(100% - 2rem) 2.5rem)" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="flex h-12 items-center justify-between">
              <span className="display text-xl">
                Divinely <span className="display-italic">Events</span>
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="-mr-2 p-2"
              >
                <X size={28} strokeWidth={1.25} />
              </button>
            </div>

            <ul className="mt-8 flex flex-1 flex-col justify-center gap-1">
              {NAV.map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <motion.a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="display block py-1.5 text-[clamp(2.1rem,9vw,3.4rem)] text-ivory/95"
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.06 }}
                  >
                    {n.label}
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              className="flex flex-col gap-5 border-t border-ivory/15 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link prefetch={false}
                href="/enquire"
                onClick={() => setOpen(false)}
                className="label inline-flex items-center justify-center border border-gold-soft bg-gold-soft px-7 py-4 text-charcoal"
              >
                Enquire Now
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ivory/75">
                <a href={SITE.phoneHref}>{SITE.phone}</a>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
