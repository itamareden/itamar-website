"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./CookieBanner.module.css";

/*
 * The Meta Pixel and the cookie card that controls it.
 *
 * - EU/UK visitors (see /api/region): the Pixel waits for "Allow".
 *   "Necessary only" is just as easy, and the answer is remembered.
 * - Everyone else: the Pixel runs and no card shows; the privacy page
 *   explains it.
 * - The "Cookie settings" button on the privacy page brings the card back
 *   for anyone, so a choice can be changed at any time.
 *
 * The Pixel only counts page views: automatic events and form matching
 * are off, so nothing people type is sent to Meta.
 */

const PIXEL_ID = "1515991487144705";
// The answer is kept in the browser: "granted" or "denied".
const STORAGE_KEY = "cookie-consent";
const REGION_KEY = "consent-region";
const OPEN_EVENT = "cookie-settings";

type Labels = {
  title: string;
  text: string;
  accept: string;
  decline: string;
  privacy: string;
};

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

// Only the live site reports to Meta, so local tests and preview copies
// don't mix into the ad audiences.
function isLiveSite() {
  return window.location.hostname.endsWith("itamareden.love");
}

// Meta's standard snippet, written out as code.
function loadPixel() {
  if (!isLiveSite()) return;
  if (window.fbq) {
    // Loaded earlier and later turned off: turn it back on.
    window.fbq("consent", "grant");
    return;
  }
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  // No automatic events or extra page details: page views only.
  fbq("set", "autoConfig", false, PIXEL_ID);
  fbq("init", PIXEL_ID);
  fbq("track", "PageView");
}

async function consentRequired(): Promise<boolean> {
  const cached = sessionStorage.getItem(REGION_KEY);
  if (cached) return cached === "consent";
  try {
    const response = await fetch("/api/region", { cache: "no-store" });
    const { consentRequired } = (await response.json()) as { consentRequired: boolean };
    sessionStorage.setItem(REGION_KEY, consentRequired ? "consent" : "notice");
    return consentRequired;
  } catch {
    return true; // can't tell: ask first
  }
}

// For the privacy page's "Cookie settings" button.
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CookieBanner({ labels, privacyHref }: { labels: Labels; privacyHref: string }) {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  useEffect(() => {
    const show = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, show);

    let cancelled = false;
    const answer = localStorage.getItem(STORAGE_KEY);
    if (answer === "granted") loadPixel();
    else if (answer !== "denied") {
      consentRequired().then((required) => {
        if (cancelled) return;
        if (required) setVisible(true);
        else loadPixel();
      });
    }
    return () => {
      cancelled = true;
      window.removeEventListener(OPEN_EVENT, show);
    };
  }, []);

  // Moving between pages doesn't reload the site, so tell the Pixel.
  useEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = pathname;
    window.fbq?.("track", "PageView");
  }, [pathname]);

  function answer(value: "granted" | "denied") {
    localStorage.setItem(STORAGE_KEY, value);
    if (value === "granted") loadPixel();
    else window.fbq?.("consent", "revoke");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className={styles.card} role="region" aria-labelledby="cookie-title">
      <div className={styles.words}>
        <h2 id="cookie-title" className={styles.title}>
          {labels.title}
        </h2>
        <p className={styles.text}>
          {labels.text}{" "}
          <Link href={privacyHref} className={styles.link}>
            {labels.privacy}
          </Link>
        </p>
      </div>
      <div className={styles.buttons}>
        <button type="button" className={styles.button} onClick={() => answer("granted")}>
          {labels.accept}
        </button>
        <button type="button" className={styles.button} onClick={() => answer("denied")}>
          {labels.decline}
        </button>
      </div>
    </div>
  );
}
