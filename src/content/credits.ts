import type { Locale } from "@/i18n/config";

/*
 * Photo credits, shown in the footer of every page.
 *
 * Photos by @sawitchka (used with her OK, 2 Nov 2026, in return for an
 * Instagram credit). Seven in total; in the site so far:
 * - public/images/about/hello.jpg (on the sofa)
 * - public/images/about/joy.jpg (black and white, lying down)
 * - public/images/challenge/guide.jpg (by the tree, in the forest)
 * - public/images/events/mindfulness/quote.jpg (in the forest, looking up)
 * plus the black-and-white portrait looking up (round 2 draft, not in use).
 *
 * Unsplash photos on the English challenge pages (names and photo IDs as in the
 * downloaded files; the page is https://unsplash.com/photos/<ID>):
 * - public/images/challenge/sunrise-deck.jpg (welcome): Jared Rice, xce530fBHrk
 * - public/images/challenge/forest-rays.jpg (day 1): Pascal Debrunner, vBtJYXG6yPA
 * - public/images/challenge/golden-forest.jpg (day 2): Ingmar, qGzd3axRSF4
 * - public/images/challenge/misty-mountains.jpg (day 3): Tadej Skofic, VWxiaKn-lVc
 * - public/images/challenge/dancer.jpg (day 4, sky and ground widened): Fito Garcia, zMWzcXMVSPA
 * - public/images/challenge/ocean-wave.jpg (day 5): Sean Oulashin, KMn4VEeEPR8
 * - public/images/challenge/mountain-flowers.jpg (closing words): Simon, UqCnDyc_3vA
 */
export const photoCredit = {
  handle: "@sawitchka",
  url: "https://www.instagram.com/sawitchka/",
  label: { he: "צילומים", en: "Photos" } satisfies Record<Locale, string>,
};
