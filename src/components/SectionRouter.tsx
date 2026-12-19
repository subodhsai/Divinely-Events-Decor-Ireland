"use client";

import { useEffect } from "react";
import { SECTIONS } from "@/lib/site";

/**
 * Gives each section of the one-page site a clean URL (/contact, /packages, ...)
 * instead of /#contact. Clicking a section link scrolls smoothly and updates the
 * address bar; opening /contact directly lands on that section.
 */

const idFromPath = (path: string): string | null => {
  const s = path.replace(/^\/+|\/+$/g, "");
  if (s === "") return "top";
  return (SECTIONS as readonly string[]).includes(s) ? s : null;
};

const pathFromId = (id: string) => (id === "top" ? "/" : `/${id}`);

function scrollToSection(id: string, behavior: ScrollBehavior) {
  if (id === "top") window.scrollTo({ top: 0, behavior });
  else document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

export default function SectionRouter() {
  useEffect(() => {
    // 1. Landed directly on /contact etc.: go there, and again once images settle the layout.
    const first = idFromPath(location.pathname);
    const timers: number[] = [];
    if (first && first !== "top") {
      history.scrollRestoration = "manual";
      scrollToSection(first, "instant");
      timers.push(window.setTimeout(() => scrollToSection(first, "instant"), 800));
    }

    // 2. Clicks on links that point at a section
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || a.origin !== location.origin || a.hash) return;
      const id = idFromPath(a.pathname);
      if (!id) return; // /privacy and anything else navigates normally
      e.preventDefault();
      scrollToSection(id, "smooth");
      if (location.pathname !== pathFromId(id)) history.pushState(null, "", pathFromId(id));
    };

    // 3. Back / forward
    const onPop = () => scrollToSection(idFromPath(location.pathname) ?? "top", "smooth");

    // 4. Keep the address bar honest while scrolling (replace, never push)
    const els = ["top", ...SECTIONS].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const path = pathFromId(en.target.id);
          if (location.pathname !== path) history.replaceState(null, "", path);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));

    document.addEventListener("click", onClick, true); // capture: wins over next/link
    window.addEventListener("popstate", onPop);
    return () => {
      timers.forEach(clearTimeout);
      io.disconnect();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return null;
}
