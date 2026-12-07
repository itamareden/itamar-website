import type { Locale } from "@/i18n/config";

/*
 * The events board (/events): its own text per language, and one shared
 * list of events.
 *
 * Each event has its text per language (`text.he`, `text.en`) and shows on
 * the board of every language it has text for.
 * - The top of the board holds one event, large and dark: the one marked
 *   `featured` (e.g. the live course while it's open), or else the weekly
 *   session. Everything else hangs on the board below, weekly first.
 * - `weekly` events never expire.
 * - Dated events drop off by themselves the day after `until` (the page
 *   reads the date on every visit).
 * - `opens: "popup"` shows the details in a large popup with its own link
 *   (/events?e=<slug>), good for small events. `opens: "page"` leads to
 *   the event's own page under app/[locale]/events/<slug>/.
 *
 * Keep the place out of the text (no venue, no island): the board is
 * reached by link and from the site, and the location is given on WhatsApp.
 */
export type EventFeel = { word: string; line: string; sub: string };

export type EventAction = { label: string; href: string };

// An event's words in one language.
export type EventText = {
  label: string; // what kind of event, e.g. "Free live talk · Insight Timer"
  title: string;
  when: string;
  summary: string;
  tag?: { big: string; small: string }; // the card's dark tag, if not a date
  image?: { src: string; alt: string };
  // The popup's extra content (opens: "popup")
  feel?: EventFeel[];
  note?: string; // a short closing line, e.g. "No experience needed"
  actions?: EventAction[];
};

export type EventItem = {
  slug: string;
  weekly?: boolean;
  featured?: boolean; // takes the large card at the top of the board
  starts?: string; // "YYYY-MM-DD": first day (for the date tag), if not `until`
  until?: string; // "YYYY-MM-DD": last day it shows (dated events)
  hidden?: boolean; // written but not shown yet
  opens: "popup" | "page";
  text: Partial<Record<Locale, EventText>>;
};

// An event as one language's board shows it: its settings and its words.
export type BoardEvent = Omit<EventItem, "text"> & EventText;

export type EventsContent = {
  title: string;
  intro: string;
  weekly: string; // heading above the weekly event on top
  featured: string; // heading above a featured event on top
  upcoming: string; // heading above the board
  homeTitle: string; // the home page's events section (shown from two events)
  homeIntro: string;
  homeButton: string;
  homeDot: string; // a swipe dot, for screen readers ("Event 2 / 3")
  glance: string; // the date strip on top, shown from four events (weekly included)
  more: string; // a card's link text
  close: string; // the popup's close button (screen readers)
  empty: string; // shown while the board is empty
  site: string; // after an event's name in a shared link's title
};

const whatsapp = (text: string) => `https://wa.me/972546353567?text=${encodeURIComponent(text)}`;

const events: EventItem[] = [
  {
    slug: "rebirthing-breathwork",
    weekly: true,
    opens: "popup",
    text: {
      en: {
        label: "Weekly group session · In person",
        title: "Rebirthing Breathwork",
        when: "Thursdays 12:00–14:00",
        summary:
          "A guided journey into ease and aliveness through breath, in a safe and supportive space.",
        tag: { big: "Thu", small: "Weekly" },
        feel: [
          { word: "Calm", line: "Quiet the overthinking mind", sub: "Connected breath brings you back into your body" },
          { word: "Release", line: "Release what you’ve been holding", sub: "Let stress and stuck emotions move, in a safe space" },
          { word: "Alive", line: "Leave lighter and more alive", sub: "Deep relaxation and an open heart" },
        ],
        note: "No experience needed · Come as you are",
        actions: [
          {
            label: "Message me for the location",
            href: whatsapp("Hi Itamar, I'd like to join the Thursday breathwork session"),
          },
        ],
      },
      he: {
        label: "מפגש קבוצתי שבועי · פנים אל פנים",
        title: "ריברסינג: נשימה מעגלית",
        when: "ימי חמישי 12:00–14:00",
        summary: "מסע מודרך אל קלילות וחיוּת דרך הנשימה, במרחב בטוח ותומך.",
        tag: { big: "ה׳", small: "כל שבוע" },
        feel: [
          { word: "רוגע", line: "להשקיט את המחשבות", sub: "הנשימה המעגלית מחזירה אתכם אל הגוף" },
          { word: "שחרור", line: "לשחרר את מה שהחזקתם", sub: "לתת ללחץ ולרגשות תקועים לנוע, במרחב בטוח" },
          { word: "חיוּת", line: "לצאת קלילים וחיים יותר", sub: "הרפיה עמוקה ולב פתוח" },
        ],
        note: "לא צריך ניסיון קודם · בואו כמו שאתם",
        actions: [
          {
            label: "שלחו לי הודעה לקבלת המיקום",
            href: whatsapp("היי איתמר, אשמח להצטרף למפגש הנשימה של יום חמישי"),
          },
        ],
      },
    },
  },
  // A free talk, as a template (fill in, set `until`, remove `hidden`):
  // {
  //   slug: "insight-timer-talk",
  //   until: "2026-12-18",
  //   hidden: true,
  //   opens: "popup",
  //   text: {
  //     en: {
  //       label: "Free live talk · Insight Timer",
  //       title: "",
  //       when: "Thursday 18 Dec · 19:00 Israel time",
  //       summary: "",
  //       actions: [{ label: "Join on Insight Timer", href: "https://insighttimer.com/..." }],
  //     },
  //     he: { ... },
  //   },
  // },
  {
    slug: "mindfulness",
    hidden: true, // until the course opens in January
    opens: "page",
    text: {
      he: {
        label: "קורס אונליין לייב",
        title: "מיינדפולנס",
        when: "מתחילים בינואר · ראשון ורביעי, 19:30",
        summary:
          "עשרה מפגשי לייב בזום, צעד אחר צעד אל חיים מודעים. בכל מפגש נושא חדש ומדיטציה מודרכת.",
      },
    },
  },
];

const he: EventsContent = {
  title: "אירועים",
  intro: "קורסים, סדנאות ומפגשים שבהם אפשר לתרגל יחד איתי.",
  weekly: "בכל שבוע",
  featured: "בפוקוס",
  upcoming: "בקרוב",
  homeTitle: "לתרגל יחד",
  homeIntro: "מפגשים, הרצאות וקורסים שבהם נושמים ומתרגלים יחד, בקבוצה.",
  homeButton: "לכל האירועים",
  homeDot: "אירוע",
  glance: "במבט אחד",
  more: "לכל הפרטים",
  close: "סגירה",
  empty: "אירועים חדשים יעלו כאן בקרוב.",
  site: "איתמר אדן",
};

const en: EventsContent = {
  title: "Events",
  intro: "Courses, workshops and gatherings where we can practise together.",
  weekly: "Every week",
  featured: "In focus",
  upcoming: "Coming up",
  homeTitle: "Practise together",
  homeIntro: "Live gatherings, talks and courses where we breathe and practise as a group.",
  homeButton: "See all events",
  homeDot: "Event",
  glance: "At a glance",
  more: "Full details",
  close: "Close",
  empty: "New events are on the way.",
  site: "Itamar Eden",
};

const content: Record<Locale, EventsContent> = { en, he };

export function getEvents(locale: Locale): EventsContent {
  return content[locale];
}

// Today's date in Israel, as "YYYY-MM-DD".
function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(new Date());
}

// Sample dated events to preview the board on the dev server only:
// /events?demo=4 adds four. Never shown on the live site.
const demo: EventItem[] = [
  ["Coming home to the body", "Thu 18 Dec · 19:00", "2026-12-18"],
  ["Breath & sound evening", "Sat 10 Jan · 18:00–20:30", "2027-01-10"],
  ["Letting go of control", "Thu 22 Jan · 19:00", "2027-01-22"],
  ["Full moon breathwork", "Tue 3 Feb · 19:00–21:00", "2027-02-03"],
].map(([title, when, until], i) => {
  const text: EventText = {
    label: "Sample event",
    title,
    when,
    summary: "A short line on what people take away from it.",
    actions: [{ label: "Sample button", href: "#" }],
  };
  return { slug: `demo-${i + 1}`, until, opens: "popup", text: { en: text, he: text } };
});

// The events a language's board shows today, in that language.
// (`featureDemo` features the first sample, to preview a featured event.)
export function getEventList(locale: Locale, demoCount = 0, featureDemo = false): BoardEvent[] {
  const now = today();
  const extra =
    process.env.NODE_ENV === "development"
      ? demo.slice(0, demoCount).map((e, i) => (featureDemo && i === 0 ? { ...e, featured: true } : e))
      : [];
  return [...events, ...extra].flatMap(({ text, ...e }) => {
    const words = text[locale];
    if (!words || e.hidden || (e.until && e.until < now)) return [];
    return [{ ...e, ...words }];
  });
}

// The small dark tag on a card: the date of a dated event ("18 / Dec"), or
// what the event gives itself (e.g. "Thu / Weekly").
export function tagOf(e: BoardEvent, locale: Locale): { big: string; small: string } | undefined {
  if (e.tag) return e.tag;
  const date = e.starts ?? e.until;
  if (!date) return undefined;
  const d = new Date(`${date}T12:00:00Z`);
  return {
    big: String(d.getUTCDate()),
    small: d.toLocaleString(locale, { month: "short", timeZone: "UTC" }),
  };
}

// The order on the board: weekly events first, then by date.
const byDate = (a: BoardEvent, b: BoardEvent) =>
  Number(!a.weekly) - Number(!b.weekly) ||
  (a.starts ?? a.until ?? "").localeCompare(b.starts ?? b.until ?? "");

// The top event (featured, or else weekly) and the rest of the board in order.
export function splitBoard(list: BoardEvent[]): { top?: BoardEvent; board: BoardEvent[] } {
  const top = list.find((e) => e.featured) ?? list.find((e) => e.weekly);
  return { top, board: list.filter((e) => e !== top).sort(byDate) };
}

// An event's address: its popup on the board, or its own page.
export function eventHref(e: BoardEvent, locale: Locale, extra = ""): string {
  return e.opens === "page" ? `/${locale}/events/${e.slug}` : `/${locale}/events?e=${e.slug}${extra}`;
}
