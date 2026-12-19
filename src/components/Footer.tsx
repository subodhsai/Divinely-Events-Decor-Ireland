"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { Button, Lines, Reveal, Rule } from "./ui";

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="display display-italic text-xl text-gold-soft">{title}</h3>
      <div className="mt-4 space-y-2 text-ivory/85">{children}</div>
    </div>
  );
}

const link =
  "inline-flex items-center gap-1.5 underline decoration-ivory/25 underline-offset-[6px] transition-colors duration-300 hover:text-gold-soft hover:decoration-gold-soft";

export default function Footer() {
  return (
    <footer id="contact" className="on-dark relative overflow-hidden bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1500px] px-6 pb-10 pt-28 sm:px-10 sm:pt-36 lg:px-16">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <Lines
              className="display text-[clamp(2.8rem,7vw,6.6rem)]"
              lines={["The art of making", { t: "moments divine.", italic: true }]}
            />
          </div>
          <Reveal className="col-span-12 lg:col-span-4 lg:justify-self-end" delay={0.2}>
            <Button href="/enquire" variant="light">
              Begin your story
            </Button>
          </Reveal>
        </div>

        <Rule tone="dark" className="my-16 sm:my-20" />

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <Col title="Telephone">
            <p>
              <a href={SITE.phoneHref} className={link}>
                {SITE.phone}
              </a>
            </p>
          </Col>
          <Col title="Email">
            <p>
              <a href={SITE.emailHref} className={`${link} break-all`}>
                {SITE.email}
              </a>
            </p>
          </Col>
          <Col title="Follow along">
            <p>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={`${link} break-all`}>
                {SITE.instagramHandle}
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden />
              </a>
            </p>
            <p>
              <a href={SITE.googleReviews} target="_blank" rel="noopener noreferrer" className={link}>
                Google reviews
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden />
              </a>
            </p>
          </Col>
          <Col title="Service area">
            <p>{SITE.serviceArea}</p>
            <p className="text-ivory/60">Luxury wedding styling and lavish event decor</p>
          </Col>
        </div>

        <div className="mt-24 flex flex-col gap-8 border-t border-ivory/15 pt-8 sm:mt-32 lg:flex-row lg:items-center lg:justify-between">
          <Link prefetch={false} href="/" className="flex items-center gap-3" aria-label="Back to top">
            <Image src="/images/logo-monogram.png" alt="" width={447} height={559} className="h-10 w-auto" />
            <span className="display text-xl">
              Divinely <span className="display-italic">Events</span>
            </span>
          </Link>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-ivory/70">
            {NAV.filter((n) => n.href !== "/contact").map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-gold-soft">
                {n.label}
              </a>
            ))}
            <Link prefetch={false} href="/privacy" className="transition-colors hover:text-gold-soft">
              Privacy Policy
            </Link>
          </nav>

          <p className="text-sm text-ivory/55">&copy; 2026 {SITE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
