"use client";

import type { ReactNode } from "react";
import { CHAPTERS, PHOTOS, type Chapter } from "@/lib/site";
import { Lines, MaskImage, Reveal, Rule } from "./ui";

function Items({ items, dark = false, cols = false }: { items: string[]; dark?: boolean; cols?: boolean }) {
  return (
    <ul className={`mt-8 ${cols ? "sm:columns-2 sm:gap-x-12" : ""}`}>
      {items.map((it, i) => (
        <Reveal as="li" key={it} delay={i * 0.07} y={10} className="break-inside-avoid">
          <span
            className={`group flex items-baseline justify-between gap-6 border-b py-4 transition-colors duration-500 ${
              dark ? "border-ivory/15 hover:border-gold-soft" : "border-hairline hover:border-gold"
            }`}
          >
            <span
              className={`display text-[1.4rem] leading-tight transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-x-1.5 sm:text-[1.65rem] ${
                dark ? "text-ivory" : "text-charcoal"
              }`}
            >
              {it}
            </span>
            <span
              aria-hidden
              className={`h-1.5 w-1.5 shrink-0 translate-y-[-0.2em] rotate-45 border transition-colors duration-500 ${
                dark ? "border-gold-soft group-hover:bg-gold-soft" : "border-gold group-hover:bg-gold"
              }`}
            />
          </span>
        </Reveal>
      ))}
    </ul>
  );
}

function Title({ ch, blurb, dark = false }: { ch: Chapter; blurb: string; dark?: boolean }) {
  const [first, ...rest] = ch.title.split(" ");
  return (
    <>
      <Lines
        className={`display text-[clamp(2.4rem,4.6vw,4.4rem)] ${dark ? "text-ivory" : "text-charcoal"}`}
        lines={[first, { t: rest.join(" "), italic: true }].filter((l) => (typeof l === "string" ? l : l.t))}
      />
      <Reveal delay={0.1}>
        <p className={`mt-6 max-w-[27rem] ${dark ? "text-ivory/70" : "text-muted"}`}>{blurb}</p>
      </Reveal>
    </>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-16">{children}</div>;
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ivory">
      {/* Intro */}
      <div className="pb-20 pt-28 sm:pb-28 sm:pt-36">
        <Frame>
          <div className="grid grid-cols-12 items-end gap-x-6">
            <div className="col-span-12 lg:col-span-8">
              <Lines
                className="display text-[clamp(2.8rem,6.2vw,5.8rem)] text-charcoal"
                lines={["Everything your day needs,", { t: "styled as one story.", italic: true }]}
              />
              <span id="services-title" className="sr-only">
                Our services
              </span>
            </div>
            <Reveal className="col-span-12 mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0" delay={0.15}>
              <p className="text-muted">
                From the first step into the church to the last dance, every element is designed to belong to the same
                story. Here is what we style, and how we group it.
              </p>
            </Reveal>
          </div>
          <Rule tone="hair" className="mt-16" />
        </Frame>
      </div>

      {/* A — Ceremony: text left, layered photographs right */}
      <div className="pb-32 sm:pb-44">
        <Frame>
          <div className="grid grid-cols-12 items-center gap-x-6 gap-y-16">
            <div className="order-2 col-span-12 lg:order-1 lg:col-span-5">
              <Title ch={CHAPTERS.ceremony} blurb="From the aisle to the altar, styled to frame the vows." />
              <Items items={CHAPTERS.ceremony.items} />
            </div>
            <div className="relative order-1 col-span-12 lg:order-2 lg:col-span-6 lg:col-start-7">
              <MaskImage
                photo={PHOTOS.draped}
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="ml-auto aspect-[5/6] w-[88%]"
                parallax={6}
                direction="down"
                position="50% 30%"
              />
              <MaskImage
                photo={PHOTOS.bouquet}
                sizes="(min-width: 1024px) 20vw, 44vw"
                className="absolute -bottom-10 left-0 aspect-[3/4] w-[40%] border-[8px] border-ivory sm:-bottom-14 lg:-left-6 lg:w-[38%]"
                parallax={10}
                direction="right"
                delay={0.25}
                position="50% 30%"
              />
            </div>
          </div>
        </Frame>
      </div>

      {/* B — Reception: a wide panorama, text panel and portrait overlapping it */}
      <div className="bg-champagne/70 pb-28 pt-24 sm:pb-40 sm:pt-32">
        <Frame>
          <div className="relative">
            <div className="relative lg:pr-[12%]">
              <MaskImage
                photo={PHOTOS.ballroom}
                sizes="(min-width: 1024px) 76vw, 92vw"
                className="aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[16/9]"
                parallax={6}
                direction="right"
                position="50% 55%"
              />
              <MaskImage
                photo={PHOTOS.candelabra}
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="absolute -bottom-14 right-3 aspect-[3/4] w-[34%] border-[8px] border-champagne sm:right-6 lg:right-0 lg:-bottom-28 lg:w-[22%]"
                parallax={9}
                direction="up"
                delay={0.2}
                position="50% 30%"
              />
            </div>
            <div className="mt-24 lg:-mt-16 lg:max-w-[48rem]">
              <div className="relative bg-ivory px-7 py-10 sm:px-12 sm:py-14">
                <Title ch={CHAPTERS.reception} blurb="Where the evening happens, dressed table by table." />
                <Items items={CHAPTERS.reception.items} cols />
              </div>
            </div>
          </div>
        </Frame>
      </div>

      {/* C — Florals: a staggered triptych under a right-aligned title */}
      <div className="py-32 sm:py-44">
        <Frame>
          <div className="grid grid-cols-12 gap-x-6 gap-y-14">
            <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:self-center">
              <Title ch={CHAPTERS.florals} blurb="The soft layers that make a room feel personal." />
              <Items items={CHAPTERS.florals.items} />
            </div>
            <div className="col-span-12 grid grid-cols-12 gap-3 sm:gap-6 lg:col-span-7 lg:col-start-1 lg:row-start-1">
              <MaskImage
                photo={PHOTOS.centrepiece}
                sizes="(min-width: 1024px) 26vw, 46vw"
                className="col-span-7 aspect-[4/5]"
                parallax={6}
                direction="up"
              />
              <div className="col-span-5 flex flex-col gap-3 pt-14 sm:gap-6 sm:pt-24">
                <MaskImage
                  photo={PHOTOS.cake}
                  sizes="(min-width: 1024px) 18vw, 36vw"
                  className="aspect-[3/4]"
                  parallax={8}
                  direction="up"
                  delay={0.15}
                />
                <MaskImage
                  photo={PHOTOS.blue}
                  sizes="(min-width: 1024px) 14vw, 30vw"
                  className="aspect-square w-[72%] self-end"
                  parallax={8}
                  direction="up"
                  delay={0.3}
                />
              </div>
            </div>
          </div>
        </Frame>
      </div>

      {/* D — Production: charcoal band, centred type between two photographs */}
      <div className="on-dark bg-charcoal py-28 text-ivory sm:py-40">
        <Frame>
          <div className="grid grid-cols-12 items-center gap-x-6 gap-y-14">
            <MaskImage
              photo={PHOTOS.chandelier}
              sizes="(min-width: 1024px) 28vw, 80vw"
              className="col-span-10 aspect-[3/4] lg:col-span-3"
              parallax={7}
              direction="left"
            />
            <div className="col-span-12 lg:col-span-5 lg:px-6">
              <Title
                dark
                ch={CHAPTERS.production}
                blurb="Structures, lighting and craft, planned and built as one production."
              />
              <Items items={CHAPTERS.production.items} dark />
            </div>
            <div className="relative col-span-12 lg:col-span-4">
              <MaskImage
                photo={PHOTOS.red}
                sizes="(min-width: 1024px) 30vw, 80vw"
                className="ml-auto aspect-[4/5] w-[78%]"
                parallax={7}
                direction="right"
                delay={0.15}
              />
              <MaskImage
                photo={PHOTOS.blackGold}
                sizes="(min-width: 1024px) 14vw, 36vw"
                className="absolute -bottom-10 left-0 aspect-[3/4] w-[36%] border-[6px] border-charcoal"
                parallax={10}
                direction="up"
                delay={0.35}
              />
            </div>
          </div>
        </Frame>
      </div>
    </section>
  );
}
