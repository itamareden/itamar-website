"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * A list (of <li> cards) that swipes sideways on phones, with dots under it showing which
 * card is in view (the dots are hidden where the row doesn't scroll).
 * Tapping a dot brings its card into view.
 */
export function SwipeDots({
  count,
  label,
  rowClass,
  dotsClass,
  dotClass,
  children,
}: {
  count: number;
  label: string; // a dot's name for screen readers: "<label> 2 / 3"
  rowClass: string;
  dotsClass: string;
  dotClass: string;
  children: ReactNode;
}) {
  const row = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.querySelector("li");
      if (!card) return;
      const step = card.getBoundingClientRect().width;
      // Math.abs: in Hebrew (right to left) the row scrolls into negatives.
      const scrolled = Math.abs(el.scrollLeft);
      // The last card can't reach the start edge: at the end, it's the one.
      const atEnd = scrolled >= el.scrollWidth - el.clientWidth - 2;
      setActive(atEnd ? count - 1 : Math.min(count - 1, Math.round(scrolled / step)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  const go = (i: number) => {
    row.current?.querySelectorAll("li")[i]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <>
      <ul ref={row} className={rowClass} data-count={count} data-stagger>
        {children}
      </ul>
      <div className={dotsClass}>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            className={dotClass}
            aria-label={`${label} ${i + 1} / ${count}`}
            aria-current={i === active || undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </>
  );
}
