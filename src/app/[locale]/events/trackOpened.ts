import { track } from "@vercel/analytics";

/*
 * Counts an opened event popup in Vercel Analytics ("Event opened"), with
 * which event it was and whether the visitor landed straight on it from a
 * shared link or opened it from the website. (Vercel's list of pages drops
 * the "?e=…" part of an address, so it can't tell the events apart.)
 *
 * Returns a function that cancels the count if it hasn't been sent yet.
 */

let landingCounted = false;

export function trackOpened(slug: string): () => void {
  let tries = 0;
  // On a direct landing the popup opens before Vercel's counter is ready,
  // and anything sent earlier is lost: wait for it, up to 10 seconds.
  const timer = setInterval(() => {
    if ("va" in window) {
      clearInterval(timer);
      track("Event opened", { event: slug, from: openedFrom(slug) });
    } else if (++tries >= 40) {
      clearInterval(timer);
    }
  }, 250);
  return () => clearInterval(timer);
}

// The address this tab first loaded, before any clicks within the site.
function openedFrom(slug: string) {
  const loaded = performance.getEntriesByType("navigation")[0]?.name;
  if (!landingCounted && loaded && new URL(loaded).searchParams.get("e") === slug) {
    landingCounted = true;
    return "shared link";
  }
  return "website";
}
