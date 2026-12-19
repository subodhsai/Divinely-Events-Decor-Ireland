"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PHOTOS } from "@/lib/site";
import { Lines, MaskImage, Reveal, Rule } from "./ui";

const FACTS = [
  { k: "Our roots", v: "An African brand, built on a decade of event styling" },
  { k: "Since 2023", v: "Operating in Ireland, serving the whole country" },
  { k: "Every occasion", v: "Weddings, corporate events and celebrations" },
];

export default function Story() {
  const reduce = useReducedMotion();
  return (
    <section id="story" className="relative overflow-hidden bg-ivory py-28 sm:py-36 lg:py-44">
      {/* Brand monogram, drifting slowly behind the copy */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-24 hidden w-[28rem] opacity-[0.07] lg:block"
        animate={reduce ? undefined : { y: [0, -18, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image src="/images/logo-monogram.png" alt="" width={447} height={559} className="h-auto w-full" />
      </motion.div>

      <div className="mx-auto grid max-w-[1500px] grid-cols-12 gap-x-6 px-6 sm:px-10 lg:px-16">
        {/* Photographs */}
        <div className="relative col-span-12 mb-20 lg:col-span-6 lg:mb-0 lg:self-start">
          <MaskImage
            photo={PHOTOS.arch}
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="aspect-[4/5] w-[86%] sm:w-[80%] lg:w-[84%]"
            parallax={7}
            position="50% 40%"
            direction="up"
          />
          <MaskImage
            photo={PHOTOS.install}
            sizes="(min-width: 1024px) 24vw, 52vw"
            className="absolute -bottom-12 right-0 aspect-[3/4] w-[50%] border-[8px] border-ivory sm:-bottom-16 sm:w-[44%] lg:-bottom-20 lg:right-[-2%] lg:w-[46%]"
            parallax={10}
            direction="left"
            delay={0.25}
            position="50% 30%"
          />
        </div>

        {/* Words */}
        <div className="col-span-12 lg:col-span-6 lg:pl-10 xl:pl-16 lg:pt-10">
          <Lines
            className="display text-[clamp(2.4rem,5vw,4.6rem)] text-charcoal"
            lines={["More Than Decor.", { t: "An Experience", italic: true }, { t: "to Remember.", italic: true }]}
          />

          <Reveal className="mt-10 space-y-6 text-[1.0625rem] text-muted measure" delay={0.1}>
            <p>
              Divinely Events Decor is an African brand that has spent the past decade transforming events into
              experiences people remember, through styling that is unmistakably its own. Over the years we have worked
              to give every occasion a special touch that leaves a lasting impression.
            </p>
            <p>
              Operating in Ireland since 2023, we now bring that expertise in magnificent event decoration to your
              special days. Whether it&rsquo;s a wedding, a corporate event or any celebration, we create the
              ambience that reflects your vision and makes the day truly memorable.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="display display-italic mt-10 max-w-[28rem] text-[1.6rem] leading-snug text-gold-deep sm:text-[1.85rem]">
              Let us bring your big day to life, with exceptional design and attention to detail.
            </p>
          </Reveal>

          <dl className="mt-14 max-w-[34rem]">
            <Rule tone="hair" />
            {FACTS.map((f, i) => (
              <Reveal key={f.k} delay={0.1 + i * 0.08} y={10}>
                <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-hairline py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="display text-lg text-charcoal">{f.k}</dt>
                  <dd className="text-[0.975rem] text-muted">{f.v}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
