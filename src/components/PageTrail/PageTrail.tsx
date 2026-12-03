"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
 * Remembers, for this browser tab only, which page of the site the visitor
 * was on before the current one, so a challenge sign-up can say where the
 * person came from ("/sessions", "/" …). Nothing is sent anywhere from here,
 * and it's forgotten when the tab closes.
 */

const CURRENT_KEY = "page-trail-current";
const PREVIOUS_KEY = "page-trail-previous";

// "/he/sessions" → "/sessions", "/he" → "/"
function withoutLocale(pathname: string) {
  return pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";
}

export function PageTrail() {
  const pathname = usePathname();

  useEffect(() => {
    const page = withoutLocale(pathname);
    const current = sessionStorage.getItem(CURRENT_KEY);
    if (current === page) return;
    if (current) sessionStorage.setItem(PREVIOUS_KEY, current);
    sessionStorage.setItem(CURRENT_KEY, page);
  }, [pathname]);

  return null;
}

// The page before this one, or "outside the site" if they arrived here
// directly (a link from WhatsApp, Instagram, a search …).
export function previousPage(): string {
  return sessionStorage.getItem(PREVIOUS_KEY) ?? "outside the site";
}
