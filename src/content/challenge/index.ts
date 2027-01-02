import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { he } from "./he";

/*
 * The 5-day challenge: settings and page text, one file per language.
 *
 * mode decides what /challenge offers:
 * - "group": a group round run in a WhatsApp group (start date + join link)
 * - "email": the self-guided version (email sign-up)
 */
export type ChallengeMode = "group" | "email";

/*
 * The five day pages, in order. The slug is the page address
 * (/he/challenge/day-1-breath) and is the same in every language.
 * Unguessable on purpose: no page may mention a later day's theme.
 */
export const challengeDays = [
  { number: 1, slug: "day-1-breath" },
  { number: 2, slug: "day-2-body-sensations" },
  { number: 3, slug: "day-3-observing-thoughts" },
  { number: 4, slug: "day-4-movement-meditation" },
  { number: 5, slug: "day-5-letting-go" },
] as const;

export type ChallengeDaySlug = (typeof challengeDays)[number]["slug"];

// The closing words, after day 5: /he/challenge/closing-words.
export const closingSlug = "closing-words";

// thumbnailTime: the second of the video whose frame is its cover picture
// (leave it out to let Mux choose).
// cover: that same frame saved on our site, so it shows at once (Mux can take
// seconds to make it). When the video or the time changes, save it again from
// https://image.mux.com/<playbackId>/thumbnail.jpg?width=1920&time=<thumbnailTime>
type Video = { title: string; playbackId: string; thumbnailTime?: number; cover?: string };

// One item of a ringed list: a plain line, or a short title with paragraphs below.
export type ListItem = string | { title: string; text: string[] };

export type ChallengeDay = {
  title: string;
  topic: string; // the title in a word or two, under the progress bar
  text: string[]; // one entry per paragraph
  video: Video;
  meditation: { title: string; src: string };
  // Under the meditation: a list of things to carry into the rest of the day.
  forTheDay: ListItem[];
};

type Step = { title: string; text: string };
// A heading whose second part is set apart (italic in English, colour in Hebrew).
type Heading = { title: string; emphasis: string };

export type ChallengeContent = {
  settings: {
    mode: ChallengeMode;
    startDate: string | null; // "YYYY-MM-DD", or null while the date isn't set
    whatsappUrl: string; // the group's invite link
  };
  hero: {
    eyebrow: string;
    heading: Heading;
    text: string;
    imageAlt: string;
    // The short facts under the join card: a big value and a line below it.
    facts: { value: string; label: string }[];
  };
  group: {
    starts: string; // followed by the formatted start date
    startsSoon: string; // shown while startDate is null (or has passed)
    // The closing band in group mode: a label, then the date as the title
    // with a countdown line, or a "coming soon" title while there's no date.
    startsHeading: (formattedDate: string) => Heading;
    countdown: (days: number) => string; // 0 = today, 1 = tomorrow
    soonHeading: Heading;
    meta: string;
    button: string;
    steps: Step[];
  };
  email: {
    title: string;
    meta: string;
    emailLabel: string; // read out by screen readers; the field shows the placeholder
    emailPlaceholder: string;
    button: string;
    note: string; // the small line under the button: what they'll get
    newsletter: string; // the optional box for occasional updates (unticked)
    success: string;
    failed: string; // shown if the sign-up could not be sent
    steps: Step[];
  };
  // Right after the hero: a few lines the reader may recognise themselves in.
  isThisYou: { heading: Heading; items: string[]; text: string };
  // A personal note from Itamar, in his own voice.
  note: {
    heading: Heading; // the title; the emphasis goes on its own line, in the accent colour
    text: string[]; // one entry per paragraph
    closing: string; // the last line, set large like the opening
  };
  // The dark band: what the reader gets out of the five days, one tool a day.
  // Each item: a one-word theme (shown as the card's title) and a line below it.
  takeaways: {
    kicker: string;
    heading: Heading;
    text: string;
    items: { label: string; text: string }[];
  };
  how: { kicker: string; heading: Heading };
  guide: {
    kicker: string;
    heading: Heading;
    text: string[]; // one entry per paragraph
    link: string; // to the About page
    imageAlt: string;
  };
  // Common beliefs that keep people from meditating, each with a short answer.
  misconceptions: {
    kicker: string;
    heading: Heading;
    items: { myth: string; truth: string }[];
  };
  faq: {
    title: string;
    // mode: shown only in that mode (e.g. a question about the WhatsApp
    // group); without it, the question shows in both.
    items: { question: string; answer: string; mode?: ChallengeMode }[];
  };
  closing: { heading: Heading; text: string };

  // Text shared by the welcome page and the day pages.
  practice: {
    kicker: string; // "5-Day Challenge"
    day: string; // "Day", followed by the number (the progress bar's day names)
    dayOfTotal: (day: number, total: number) => string; // "Day 3 of 5"
    progressLabel: string; // screen-reader name of the progress bar
    dayDone: string; // "completed", read out for each day's dot
    dayNotDone: string;
    dayComplete: string;
    videoHeading: string; // above each day's video
    closingVideoHeading: string; // above the video on the closing page
    meditationHeading: string;
    forTheDayHeading: string;
    untilTomorrow: string; // small heading above nextNote
    nextNote: string; // under each day except the last
    player: { play: string; pause: string; back: string; forward: string; seek: string };
  };
  welcome: {
    heading: Heading;
    text: string[]; // one entry per paragraph
    // heading: shown above the video; the video's own title is on its bar.
    videos: (Video & { heading: string })[];
    // Under the last video: each item a short title with a paragraph or two below.
    prepare: { heading: string; items: ListItem[] };
    nextNote: string;
  };
  days: Record<ChallengeDaySlug, ChallengeDay>;
  // After the last meditation, on the day 5 page.
  finale: {
    // The card at the bottom of day 5 that leads to the closing page
    // (its title is the video's title, its picture a still from the video).
    teaser: { kicker: string; text: string; button: string };
    progressLabel: string; // beside the progress bar on the closing page
    heading: Heading;
    text: string[]; // one entry per paragraph
    video: Video;
    // "How was the journey?" form; the day choices are the day titles.
    share: {
      heading: string; // closed: the card's title
      invite: string; // closed: the line under it
      toggle: string; // closed: the button that opens the form
      text: string; // open: above the questions
      dayQuestion: string;
      takeAway: string;
      improve: string;
      name: string; // optional
      email: string; // optional: lets Itamar reply
      button: string;
      close: string; // closes the form without sending
      success: string; // after sending: the card's title
      successText: string; // after sending: the line under it
      failed: string; // shown if the answers could not be sent
    };
    // The dark "the journey continues" band: a short note from Itamar
    // and two buttons (a first conversation, then events).
    continue: {
      heading: Heading;
      name: string;
      role: string;
      imageAlt: string;
      note: string[]; // one entry per paragraph
      primary: string;
      secondary: string;
    };
    socialHeading: string;
  };
};

const content: Record<Locale, ChallengeContent> = { en, he };

export function getChallenge(locale: Locale): ChallengeContent {
  return content[locale];
}
