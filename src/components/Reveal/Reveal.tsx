"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// What gently appears as it scrolls into view: the cards of each list
// marked data-stagger (text and photos stay still). The animations themselves are in globals.css.
const TARGETS = "[data-stagger] > *";

/*
 * Plays each animation once, at its own pace, when the element comes into
 * view, so a quick scroll can't skip it. Whatever is already on screen when
 * the page opens is left as is, and nothing is hidden without JavaScript or
 * for people who ask their device for less motion.
 */
export function Reveal() {
  const pathname = usePathname(); // run again on each new page

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Elements arriving together come in one after another.
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty("--delay", `${Math.min(order, 4) * 110}ms`);
          el.dataset.reveal = "shown";
          observer.unobserve(el);
          order++;
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    const fold = window.innerHeight;
    for (const el of document.querySelectorAll<HTMLElement>(TARGETS)) {
      if (el.dataset.reveal) continue;
      if (el.getBoundingClientRect().top < fold) continue; // already on screen
      el.dataset.reveal = "waiting";
      observer.observe(el);
    }

    // On leaving (or React's double run in development), show anything still
    // waiting, so nothing stays hidden without an observer to reveal it.
    return () => {
      observer.disconnect();
      for (const el of document.querySelectorAll<HTMLElement>('[data-reveal="waiting"]')) {
        delete el.dataset.reveal;
      }
    };
  }, [pathname]);

  return null;
}
