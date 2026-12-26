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
 * - `weekly` events never expire. `pausedUntil` hides one for a while
 *   (e.g. a week it moves to another day), and it returns by itself.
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
  image?: { src: string; alt: string }; // the event's photo, on its cards and popup
  // A flyer: shown whole in the popup (in place of the photo), never on the
  // cards. `og` is its 1200×630 crop for the link preview (public/og/).
  // `ratio` is its shape if it isn't the usual upright one, e.g. "1 / 1".
  poster?: { src: string; alt: string; og?: string; ratio?: string };
  og?: string; // the link preview picture (1200×630 in public/og/), if not the poster's or the photo
  // The popup's extra content (opens: "popup")
  about?: string[]; // more paragraphs, after the summary
  expect?: { title: string; items: string[] }; // e.g. "What to expect"
  practical?: { title: string; items: string[] }; // e.g. "Good to know", after `feel`
  feel?: EventFeel[];
  note?: string; // a short closing line, e.g. "No experience needed"
  actions?: EventAction[];
};

export type EventItem = {
  slug: string;
  weekly?: boolean;
  pausedUntil?: string; // "YYYY-MM-DD": a weekly event stays hidden up to and including this day
  featured?: boolean; // takes the large card at the top of the board
  starts?: string; // "YYYY-MM-DD": first day (for the date tag), if not `until`
  until?: string; // "YYYY-MM-DD": last day it shows (dated events)
  startsAt?: string; // exact start in UTC ("2026-12-10T13:00:00Z"): shown in each visitor's time zone
  minutes?: number; // how long it lasts
  free?: boolean; // shows a "Free" badge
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
  free: string; // the badge on free events
  close: string; // the popup's close button (screen readers)
  empty: string; // shown while the board is empty
  site: string; // after an event's name in a shared link's title
};

const whatsapp = (text: string) => `https://wa.me/972546353567?text=${encodeURIComponent(text)}`;

// The weekly Rebirthing session's words, shared with one-off dates.
const rebirthingText: Record<"en" | "he", EventText> = {
  en: {
    label: "Weekly group session · In person",
    title: "Rebirthing Breathwork",
    when: "Thursdays 12:00–14:00",
    summary:
      "A guided journey into ease and aliveness through breath, in a safe and supportive space.",
    tag: { big: "Thu", small: "Weekly" },
    image: {
      src: "/images/events/rebirthing-room.jpg",
      alt: "People lying on mats in a bright wooden practice hall, resting after breathwork",
    },
    practical: {
      title: "Good to know",
      items: [
        "Small group, up to 10 people, so there's space and attention for each of you",
        "Come with a light stomach: best to eat at least an hour before",
        "Wear something comfy you'd happily lie down in",
      ],
    },
    poster: {
      src: "/images/events/rebirthing-flyer.jpg",
      alt: "Flyer: Rebirthing Breathwork, Thursdays 12:00–14:00, a weekly group session guided by Itamar",
      og: "/og/rebirthing.jpg",
    },
    feel: [
      { word: "Calm", line: "Quiet the overthinking mind", sub: "Connected breath brings you back into your body" },
      { word: "Release", line: "Release what you’ve been holding", sub: "Let stress and stuck emotions move, in a safe space" },
      { word: "Alive", line: "Leave lighter and more alive", sub: "Deep relaxation and an open heart" },
    ],
    note: "No experience needed · Come as you are",
    actions: [
      {
        label: "Message me for details",
        href: whatsapp("Hi Itamar, I saw the Thursday Rebirthing session on your website and would love to hear more"),
      },
    ],
  },
  he: {
    label: "מפגש קבוצתי שבועי",
    title: "ריברסינג: נשימה מעגלית",
    when: "ימי חמישי 12:00–14:00",
    summary: "מסע מודרך אל רוגע וחיוּת דרך הנשימה, במרחב בטוח ותומך.",
    tag: { big: "ה׳", small: "שבועי" },
    image: {
      src: "/images/events/rebirthing-room.jpg",
      alt: "אנשים שוכבים על מזרנים באולם תרגול מעץ, מלא אור, במנוחה אחרי נשימה",
    },
    practical: {
      title: "טוב לדעת",
      items: [
        "קבוצה קטנה, עד 10 משתתפים, כדי שיהיו מקום ותשומת לב לכל אחד ואחת",
        "כדאי להגיע עם בטן קלה: הארוחה האחרונה לפחות שעה לפני",
        "בגדים נוחים שנעים לשכב בהם",
      ],
    },
    poster: {
      src: "/images/events/rebirthing-flyer.jpg",
      alt: "פלייר: ריברסינג, נשימה מעגלית, בימי חמישי 12:00–14:00, מפגש קבוצתי שבועי בהנחיית איתמר",
      og: "/og/rebirthing.jpg",
    },
    feel: [
      { word: "רוגע", line: "להשקיט את המחשבות", sub: "הנשימה המעגלית מחזירה אתכם אל הגוף" },
      { word: "שחרור", line: "לשחרר את מה שהחזקתם", sub: "לתת ללחץ ולרגשות תקועים לנוע, במרחב בטוח" },
      { word: "חיוּת", line: "לצאת קלילים וחיים יותר", sub: "הרפיה עמוקה ולב פתוח" },
    ],
    note: "לא צריך ניסיון קודם · בואו כמו שאתם",
    actions: [
      {
        label: "שלחו לי הודעה לפרטים",
        href: whatsapp("היי איתמר, ראיתי באתר את מפגש הריברסינג של יום חמישי ואשמח לשמוע פרטים"),
      },
    ],
  },
};

// The Manifestation Journey workshop, year-end edition (Dec 2026). Each date
// is its own card, with the date in its sign-up message.
function manifestationYearEnd(d: {
  slug: string;
  until: string;
  whenEn: string;
  whenHe: string;
  dayEn: string;
  dayHe: string;
}): EventItem {
  return {
    slug: d.slug,
    until: d.until,
    opens: "popup",
    text: {
      en: {
        label: "Year-end workshop · In person",
        title: "Manifestation Journey",
        when: d.whenEn,
        summary: "As the year draws to a close, pause, dream boldly, and choose the life you’re ready to create in 2027.",
        image: {
          src: "/images/events/manifestation-photos.jpg",
          alt: "A collage of dreams: a family on the beach, a home with a pool, a wedding, a musician on stage, turquoise water",
        },
        poster: {
          src: "/images/events/manifestation-flyer-en.jpg",
          alt: "Flyer: Manifestation Journey, meditation, writing and breathwork, with a collage of dreams",
          og: "/og/manifestation-en.jpg",
          ratio: "1 / 1",
        },
        about: [
          "A new year is an invitation. What will you carry forward, and what are you ready to release? Together we’ll make room to dream big, listen to the body, and leave with a clear sense of where you’re headed.",
        ],
        feel: [
          { word: "Vision", line: "Guided visualisation meditation", sub: "To see and feel the life you truly want" },
          { word: "Clarity", line: "Journaling and a letter to yourself", sub: "To name what you truly want" },
          { word: "Release", line: "Rebirthing breathwork", sub: "To release emotional blocks from the body and make room for the new" },
        ],
        practical: { title: "Good to know", items: ["Come in comfortable clothes"] },
        note: "No experience needed · Come as you are",
        actions: [
          {
            label: "Message me to sign up",
            href: whatsapp(`Hi Itamar, I’d love to join the year-end Manifestation Journey on ${d.dayEn}. Could you send me the details?`),
          },
        ],
      },
      he: {
        label: "סדנת סוף שנה · פנים אל פנים",
        title: "יצירת מציאות",
        when: d.whenHe,
        summary: "לפני שהשנה נסגרת: לעצור, לחלום בגדול, ולבחור באומץ את החיים שאתם רוצים לחיות ב-2027.",
        image: {
          src: "/images/events/manifestation-photos.jpg",
          alt: "קולאז׳ של חלומות: משפחה על החוף, בית עם בריכה, חתונה, מוזיקאי על הבמה, מים בצבע טורקיז",
        },
        poster: {
          src: "/images/events/manifestation-flyer-he.jpg",
          alt: "פלייר: סדנת יצירת מציאות, מדיטציה מונחית, כתיבה ונשימות ריברסינג, עם קולאז׳ של חלומות",
          og: "/og/manifestation-he.jpg",
          ratio: "1 / 1",
        },
        about: [
          "השנה החדשה היא הזמנה. מה תבחרו לקחת איתכם הלאה, ומה אתם מוכנים לשחרר? בסדנה ניתן לעצמנו מקום לחלום בגדול, להקשיב לגוף, ולצאת עם תחושה ברורה של הכיוון.",
        ],
        feel: [
          { word: "חזון", line: "מדיטציית דמיון מודרך", sub: "לראות ולהרגיש את החיים שאתם באמת רוצים" },
          { word: "בהירות", line: "כתיבה אישית ומכתב לעצמכם", sub: "לתת מילים למה שאתם רוצים" },
          { word: "שחרור", line: "נשימות ריברסינג", sub: "לשחרר חסמים רגשיים מהגוף ולפנות מקום לחדש" },
        ],
        practical: { title: "טוב לדעת", items: ["מומלץ להגיע בבגדים נוחים"] },
        note: "לא צריך ניסיון קודם · בואו כמו שאתם",
        actions: [
          {
            label: "שלחו לי הודעה להרשמה",
            href: whatsapp(`היי איתמר, אשמח להצטרף לסדנת יצירת מציאות לסוף השנה ביום ${d.dayHe}. אפשר לקבל פרטים?`),
          },
        ],
      },
    },
  };
}

const events: EventItem[] = [
  {
    slug: "rebirthing-breathwork",
    weekly: true,
    opens: "popup",
    hidden: true, // not every week for now: single dates below. Remove to bring it back
    text: rebirthingText,
  },
  // A single date of the weekly session, with the date on its flyer.
  {
    slug: "rebirthing-breathwork-24-dec",
    until: "2026-12-24",
    opens: "popup",
    text: {
      en: {
        ...rebirthingText.en,
        label: "Group session · In person",
        when: "Thu 24 Dec · 12:00–14:00",
        tag: undefined, // the date instead of "Thu / Weekly"
        poster: {
          src: "/images/events/rebirthing-flyer-24-dec.jpg",
          alt: "Flyer: Rebirthing Breathwork, Thursday 24 Dec 12:00–14:00, a group session guided by Itamar",
          og: "/og/rebirthing.jpg",
        },
      },
      he: {
        ...rebirthingText.he,
        label: "מפגש קבוצתי",
        when: "חמישי 24 בדצמבר · 12:00–14:00",
        tag: undefined,
        poster: {
          src: "/images/events/rebirthing-flyer-24-dec.jpg",
          alt: "פלייר: ריברסינג, נשימה מעגלית, יום חמישי 24 בדצמבר 12:00–14:00, מפגש קבוצתי בהנחיית איתמר",
          og: "/og/rebirthing.jpg",
        },
      },
    },
  },
  // The Manifestation Journey, year-end edition: two dates.
  manifestationYearEnd({
    slug: "manifestation-journey-29-dec",
    until: "2026-12-29",
    whenEn: "Tue 29 Dec · 11:30–14:30",
    whenHe: "שלישי 29 בדצמבר · 11:30–14:30",
    dayEn: "Tuesday 29 Dec",
    dayHe: "שלישי 29 בדצמבר",
  }),
  manifestationYearEnd({
    slug: "manifestation-journey-31-dec",
    until: "2026-12-31",
    whenEn: "Thu 31 Dec · 12:00–15:00",
    whenHe: "חמישי 31 בדצמבר · 12:00–15:00",
    dayEn: "Thursday 31 Dec",
    dayHe: "חמישי 31 בדצמבר",
  }),
  {
    slug: "stop-waiting-start-living",
    until: "2026-12-14",
    startsAt: "2026-12-14T04:00:00Z", // 11:00 Thailand, 06:00 Israel
    minutes: 60,
    free: true,
    opens: "popup",
    text: {
      en: {
        label: "Live talk · Insight Timer",
        og: "/og/home.jpg",
        image: {
          src: "/images/events/stop-waiting.jpg",
          alt: "A woman leaping barefoot across a field at sunset, arms stretched to the sky",
        },
        title: "Stop Waiting, Start Living",
        when: "Mon 14 Dec · 04:00 GMT · 60 min",
        summary: "Ending 2026 with one step forward: why we keep postponing our own lives, and how to move past it.",
        about: [
          "How many times have you told yourself, “I'll start after…”? After things calm down. After I find the right job. After the new year. And then “after” comes, and there's another one. Without noticing, life becomes a waiting room.",
          "As 2026 comes to an end, this session is an invitation to stop waiting. Even one small step counts.",
        ],
        expect: {
          title: "What to expect",
          items: [
            "A talk on why we delay, and what helps us begin",
            "Two short writing reflections (bring a pen and paper)",
            "A guided meditation to help you feel ready for your next step",
          ],
        },
        note: "No experience needed · Come as you are",
        actions: [{ label: "Join on Insight Timer", href: "https://insig.ht/RnOly7jqM8b" }],
      },
      he: {
        label: "הרצאה בלייב · Insight Timer · באנגלית",
        og: "/og/home.jpg",
        image: {
          src: "/images/events/stop-waiting.jpg",
          alt: "אישה קופצת יחפה בשדה בשקיעה, הידיים מתוחות אל השמיים",
        },
        title: "להפסיק לחכות, להתחיל לחיות",
        when: "שני 14 בדצמבר · 06:00 שעון ישראל · 60 דק׳",
        summary: "לסיים את 2026 בצעד אחד קדימה: למה אנחנו דוחים את החיים שלנו, ואיך עוברים את זה.",
        about: [
          "כמה פעמים אמרתם לעצמכם ״אתחיל אחרי…״? אחרי שיירגע. אחרי שאמצא את העבודה הנכונה. אחרי השנה החדשה. ואז ה״אחרי״ מגיע, ויש עוד אחד. בלי לשים לב, החיים הופכים לחדר המתנה.",
          "לקראת סוף 2026, המפגש הזה הוא הזמנה להפסיק לחכות. גם צעד אחד קטן נחשב.",
        ],
        expect: {
          title: "מה יהיה במפגש",
          items: [
            "הרצאה על למה אנחנו דוחים, ומה עוזר להתחיל",
            "שני תרגילי כתיבה קצרים (הביאו דף ועט)",
            "מדיטציה מודרכת שתעזור להרגיש מוכנים לצעד הבא",
          ],
        },
        note: "לא צריך ניסיון קודם · ההרצאה באנגלית",
        actions: [{ label: "להצטרפות ב-Insight Timer", href: "https://insig.ht/RnOly7jqM8b" }],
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
  glance: "במבט מהיר",
  more: "לכל הפרטים",
  free: "בחינם",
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
  free: "Free",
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
    if (!words || e.hidden || (e.until && e.until < now) || (e.pausedUntil && now <= e.pausedUntil)) return [];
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
