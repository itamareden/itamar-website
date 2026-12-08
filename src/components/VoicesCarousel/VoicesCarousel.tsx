"use client";

import { useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { VoicesContent } from "@/content/voices";
import styles from "./VoicesCarousel.module.css";

function Arrow() {
  return (
    <svg
      viewBox="0 0 28 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M27 7H2M8 1 2 7l6 6" />
    </svg>
  );
}

// How far a drag must travel to count as a swipe, in pixels.
const SWIPE_PX = 40;

type VoicesCarouselProps = {
  content: VoicesContent;
  href: string; // where the full reviews live
  className?: string;
};

/*
 * What people say, on the homepage: one review's strongest line at a time.
 * The right arrow moves forward, since that's the one people reach for;
 * swiping left does the same. While a finger (or mouse) drags, the review
 * moves with it; let go far enough and it slides out that way while the
 * next one slides in from the other side, otherwise it springs back.
 */
export function VoicesCarousel({ content, href, className }: VoicesCarouselProps) {
  const count = content.items.length;
  const [current, setCurrent] = useState(0);
  const swipeStart = useRef<number | null>(null);
  // How far the current review is dragged right now (null: not dragging).
  const [drag, setDrag] = useState<number | null>(null);
  // After a swipe: the review leaving (and from where), and the side the
  // new one comes in from (-1 left, 1 right; 0 for a plain fade).
  const [leaving, setLeaving] = useState<{ index: number; from: number; side: number } | null>(null);
  const [enterSide, setEnterSide] = useState(0);

  const show = (index: number) => {
    setLeaving(null);
    setEnterSide(0);
    setCurrent((index + count) % count);
  };

  const endDrag = (clientX: number | null) => {
    if (swipeStart.current === null) return;
    const moved = clientX === null ? 0 : clientX - swipeStart.current;
    swipeStart.current = null;
    setDrag(null);
    if (Math.abs(moved) > SWIPE_PX) {
      const side = moved < 0 ? -1 : 1; // the way the finger went
      setLeaving({ index: current, from: moved, side });
      setEnterSide(-side);
      setCurrent((current + (moved < 0 ? 1 : -1) + count) % count);
    }
  };

  const cardClass = (index: number) => {
    if (index === current) {
      if (drag !== null) return `${styles.current} ${styles.dragging}`;
      if (enterSide) return `${styles.current} ${enterSide > 0 ? styles.enterRight : styles.enterLeft}`;
      return styles.current;
    }
    if (leaving?.index === index) return `${styles.resting} ${leaving.side > 0 ? styles.leaveRight : styles.leaveLeft}`;
    return styles.resting;
  };

  const cardStyle = (index: number) => {
    if (index === current && drag !== null) return { translate: `${drag}px 0` };
    if (leaving?.index === index) return { "--from": `${leaving.from}px` } as CSSProperties;
    return undefined;
  };

  return (
    <section className={`${styles.voices} ${className ?? ""}`}>
      <h2 className={styles.title}>
        {content.title} <em>{content.emphasis}</em>
      </h2>

      <div className={styles.carousel}>
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          aria-label={content.next}
          onClick={() => show(current + 1)}
        >
          <Arrow />
        </button>

        {/* Every card sits in the same grid cell, so the tallest sets the
            height and nothing below moves between reviews. */}
        <ul
          className={styles.cards}
          aria-live="polite"
          onPointerDown={(event) => {
            swipeStart.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (swipeStart.current !== null) setDrag(event.clientX - swipeStart.current);
          }}
          onPointerUp={(event) => endDrag(event.clientX)}
          onPointerCancel={() => endDrag(null)}
        >
          {content.items.map((voice, index) => (
            <li key={voice.name} className={cardClass(index)} style={cardStyle(index)}>
              <figure
                className={styles.card}
                lang={voice.lang}
                dir={voice.lang ? "ltr" : undefined}
              >
                <p className={styles.headline}>{voice.headline}</p>
                <figcaption>
                  <strong>{voice.name}</strong> · {voice.detail}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`${styles.arrow} ${styles.previous}`}
          aria-label={content.previous}
          onClick={() => show(current - 1)}
        >
          <Arrow />
        </button>

        <div className={styles.dots}>
          {content.items.map((voice, index) => (
            <button
              key={voice.name}
              type="button"
              className={styles.dot}
              aria-label={voice.name}
              aria-current={index === current ? "true" : undefined}
              onClick={() => show(index)}
            />
          ))}
        </div>
      </div>

      <Link href={href} className={styles.fullLink}>
        {content.readAll}
      </Link>
    </section>
  );
}
