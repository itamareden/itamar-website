/*
 * Interface text in English: labels, buttons, navigation.
 * Page content (About text, event descriptions) lives in content/, not here.
 *
 * This file is the reference: its shape defines the Dictionary type,
 * so every key here must also exist in he.ts.
 */

export const en = {
  site: {
    name: "Itamar Eden",
    tagline: "Meditation, breath, movement and embodiment.",
    description: "Meditation, breath, movement and embodiment with Itamar Eden.",
  },
  nav: {
    home: "Home",
    about: "About",
    sessions: "Private sessions",
    // Empty: no Events link in the English nav and footer while there are
    // no English events.
    events: "",
    courses: "Courses",
    practices: "Meditations",
    challenge: "5-Day Challenge",
    contact: "Contact",
  },
  // Mobile menu button (read by screen readers; the button itself shows an icon).
  menu: {
    open: "Open menu",
    close: "Close menu",
  },
  // Homepage hero. Short enough to live here until the homepage gets
  // its own content file.
  home: {
    heroTitle: "Coming back",
    heroTitleEmphasis: "to life.",
    heroLines: [
      "Learning to listen to your inner voice and being your own guide.",
      "Letting go and trusting as a way of life.",
    ],
    // Empty: no hero button until the challenge has English.
    heroCta: "",
    heroImageAlt:
      "Itamar sitting cross-legged on a rock in a forest stream, arms wrapped around himself, eyes closed",
  },
  // The footer on every page: the mailing list, then links to the offerings.
  footer: {
    listTitle: "A short letter, once a month",
    listText: "New meditations, personal reflections, and a first look at upcoming events and courses.",
    firstName: "First name",
    email: "Email",
    join: "Join",
    joined: "So glad you joined! Good things are on their way.",
    joinFailed: "Something went wrong and you weren't signed up. Check your email address and try again in a moment.",
    linksLabel: "Ways to practise together",
    // Empty: no challenge link until the challenge has English.
    challenge: "",
    freeMeditations: "Free meditations",
    privacy: "Privacy policy",
  },
  notFound: {
    title: "Page not found",
    text: "The page you're looking for doesn't exist or has moved.",
    home: "Back to the home page",
  },
  consent: {
    title: "Shall we stay in touch?",
    text: "With your permission, optional cookies help me share upcoming courses, events and gatherings with you. It's your choice, and you can change it any time.",
    accept: "Allow cookies",
    decline: "No thanks",
    privacy: "Privacy policy",
  },
};

export type Dictionary = typeof en;
