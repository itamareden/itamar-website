import type { Locale } from "@/i18n/config";

/*
 * The homepage sections below the hero: what opens up for them (no
 * buttons, just a reason to keep reading), a hello beside a portrait, and the ways to
 * practise together (challenge, course, sessions).
 *
 * A language without content here shows only the hero and the sections
 * that have their own content. Each language picks its own ways cards.
 * Draft copy, to be refined.
 */
export type WayCard = {
  label: string; // a short line above the title, e.g. the format
  title: string;
  text: string; // \n starts a new line
  cta: string;
  href: string; // a page, or #free-meditations further down the homepage
  image: string;
  imageAlt: string;
  imagePosition?: string; // CSS object-position, to keep the subject in the crop
};

export type HomeSections = {
  invite: {
    opening: string; // a short opener, in the accent
    imagine: string[]; // what they imagine, in the heading font, one line each
    question?: string; // optional: a line of its own between the lead and the body
    body: string[]; // the rest of the text, quieter, one paragraph each; **bold** parts allowed
  };
  hello: {
    title: string;
    emphasis: string;
    text: string[];
    link: { label: string; href: string };
    imageAlt: string;
  };
  ways: {
    kicker: string;
    title: string;
    emphasis: string;
    items: WayCard[];
  };
};

const he: HomeSections = {
  // Right under the hero: an invitation to imagine, text only, no call to action.
  invite: {
    opening: "תגידו רגע...",
    imagine: [
      "חשבתם פעם איך הייתם באמת רוצים שהחיים שלכם ייראו? ברגעים שבהם שומר הראש שבפנים, הספק, נרדם לרגע בשמירה, ואתם מרשים לעצמכם לחלום?",
      "אולי יש שם יותר שמחה, יותר לב, יותר משחק. ובטח יותר טבעיות ופחות מאמץ.",
      "אולי סוף סוף לתת לחלום ההוא, שמחכה בסבלנות כבר הרבה זמן, הזדמנות אמיתית? אולי זאת התחושה שבאתם לעולם בשביל הרפתקה אחרת?",
    ],
    body: [
      "הרבה פעמים בחיים אנחנו מפספסים הזדמנויות בגלל הספק. \"אני לא אצליח\", \"אני לא מספיק טוב/ה\", \"פשוט אין לי מזל\"... נשמע לכם מוכר?",
      "הספק יודע להישמע מאוד משכנע, בטח בהתחלה. אבל מי אמר שצריך לדעת מראש איך כל הדרך תיראה?",
      "כשנוסעים מרמת הגולן לאילת, לא צריך לראות מראש את כל הדרך. מספיק לראות את ה־200 מטר הבאים, ולסמוך על התמרורים שייקחו אותנו לאן שצריך.",
      "**וזה כל העניין: ללמוד להקשיב לתמרורים שהחיים מציבים לנו, ולסמוך על הדרך.** אני אשמח ללוות אתכם ולעזור לכם לזהות אותם.",
    ],
  },
  hello: {
    title: "היי,",
    emphasis: "אני איתמר",
    text: [
      "אני מנחה מדיטציה, נשימה ותנועה, ומלווה אנשים בדרך חזרה לעצמם: לגוף, ללב ולשמחה שכבר נמצאת בתוכם.",
      "האמת? אם הייתם אומרים לי לפני כמה שנים שאעמוד מול אנשים, אנחה קבוצות ואשתף כל כך הרבה מעצמי, היה לי קשה להאמין.",
      "במשך שנים הרגשתי שיש בי הרבה יותר ממה שאני מעז להביא לידי ביטוי. רציתי להיפתח, להתנסות, להיות חופשי יותר להביא את עצמי לעולם. אבל הרגישות והפחדים שלי לא פעם השאירו אותי מאחורי הקלעים. בעבודה, בחברה, כמעט בכל מקום. וככה, לא מעט חלקים ממני נשארו בפנים, מחכים שאמצא את האומץ לתת להם מקום.",
    ],
    link: { label: "להכיר אותי עוד ←", href: "/he/about" },
    imageAlt: "איתמר בכובע צמר ובקפוצ׳ון סגלגל, מביט למעלה ליד עץ ביער ירוק",
  },
  ways: {
    kicker: "דרכים לתרגל יחד",
    title: "מאיפה",
    emphasis: "תרצו להתחיל?",
    items: [
      {
        label: "חינם · 5 ימים",
        title: "אתגר 5 הימים",
        text: "חמישה ימים, חמישה מפגשים קטנים עם עצמכם. הזדמנות להתחיל לתרגל, או לחזור למדיטציה, ולגלות כמה טוב זה מרגיש להקדיש לעצמכם קצת זמן בכל יום.",
        cta: "להצטרף לאתגר",
        href: "/he/challenge",
        image: "/images/challenge/hero.jpg",
        imageAlt: "איתמר מודט על סלע ליד נחל ביער",
      },
      // The live mindfulness course card returns here once its page is public:
      // { label: "קורס לייב בזום", title: "מיינדפולנס",
      //   text: "עשרה מפגשים חיים, עשרה מסעות קטנים פנימה. דרך תרגול והתנסות נגלה עוד רבדים בתוכנו, ונפתח אפשרויות חדשות לפגוש את עצמנו ואת החיים.",
      //   cta: "לפרטים על הקורס", href: "/he/events/mindfulness",
      //   image: "/images/events/mindfulness/who.jpg", imageAlt: "איתמר יושב על כיסא ומודט בעיניים עצומות",
      //   imagePosition: "50% 30%" },
      {
        label: "קורס מוקלט · בקצב שלכם",
        title: "Breathing Life",
        text: "כלים פשוטים של נשימה מודעת ומדיטציה, שמביאים רוגע, איזון ונוכחות לחיים שלכם. שיעורים מוקלטים שאפשר לתרגל מכל מקום.",
        cta: "לפרטים על הקורס",
        href: "/he/courses/breathing-life",
        image: "/images/courses/breathing-life-hero.jpg",
        imageAlt: "איתמר בקורס Breathing Life",
      },
      {
        label: "אישי · זוגי · קבוצתי",
        title: "מפגשים",
        text: "כמה שעות שבהן אפשר להתרווח, לנשום ולפגוש את עצמכם קצת אחרת. כל מפגש נבנה מתוך ההקשבה אליכם ולמה שחי בכם באותו יום.",
        cta: "למפגשים",
        href: "/he/sessions",
        image: "/images/sessions/session.jpg",
        imageAlt: "איתמר מלווה מפגש נשימה",
        imagePosition: "62% 50%",
      },
    ],
  },
};

// English: sessions, the recorded course and the free meditations
// (the challenge and the live course are Hebrew only for now).
const en: HomeSections = {
  invite: {
    opening: "What if it's possible...",
    imagine: [
      "Have you ever wondered what you'd really want your life to look like? In those little moments when our bodyguard, doubt, falls asleep, and you let yourself dream?",
      "Maybe there's more joy there, more heart, more play. And definitely a lot more ease, and just being naturally you.",
      "Maybe it's finally giving that dream, the one that's been waiting so patiently, a real chance? Or maybe it's this feeling you have that you came into this world for a different adventure?",
    ],
    body: [
      "So many times in life, we miss opportunities because of doubt. \"It will never happen for me.\" \"I'm not good enough.\" \"I'm just not that lucky.\" Sound familiar?",
      "Doubt can sound very convincing, especially in the beginning. But who says you need to see the whole road ahead?",
      "Driving from New York to LA, you don't need to know the entire route before you set off. You only need to see the next 200 meters, paying attention to the signs along the way and trusting they'll take you where you need to go.",
      "**That's the whole art of it: learning to read the signs life puts in front of you, and trusting the road.** I'd love to walk next to you and help you notice them.",
    ],
  },
  hello: {
    title: "Hi,",
    emphasis: "I'm Itamar",
    text: [
      "I guide meditation, breathwork and embodiment. I help people feel at ease being themselves, connect with their bodies, and open up to life.",
      "The truth? If you'd told me a few years ago that I'd be standing in front of people, leading groups and sharing so much of myself, I probably wouldn't have believed you.",
      "For years I felt there was so much more in me than I dared to express. I wanted to open up, to explore, to feel freer to bring myself into the world. But my sensitivity and my fears often kept me behind the scenes. At work, with friends, almost everywhere. And so many parts of me stayed inside, waiting for me to find the courage to give them room.",
    ],
    link: { label: "Get to know me →", href: "/en/about" },
    imageAlt: "Itamar in a wool hat and a purple hoodie, looking up beside a tree in a green forest",
  },
  ways: {
    kicker: "Ways to practise together",
    title: "Where would you",
    emphasis: "like to begin?",
    items: [
      {
        label: "Private · Couples · Group",
        title: "Sessions",
        text: "Come as you are, with whatever's on your mind or in your heart. A few hours to breathe deeply, soften, and meet yourself in a new way. Each session is shaped by deep listening to what's alive in you that day.",
        cta: "Explore sessions",
        href: "/en/sessions",
        image: "/images/sessions/session.jpg",
        imageAlt: "Itamar guiding a breathwork session",
        imagePosition: "62% 50%",
      },
      {
        label: "Online course · At your own pace",
        title: "Breathing Life",
        text: "Simple breathing techniques and guided practices for more calm, balance and presence in everyday life. Recorded lessons you can take from anywhere.",
        cta: "About the course",
        href: "/en/courses/breathing-life",
        image: "/images/courses/breathing-life-hero.jpg",
        imageAlt: "Itamar in the Breathing Life course",
      },
      {
        label: "Free · Guided meditations",
        title: "Free meditations",
        text: "Take a moment for yourself. These free guided meditations are an invitation to turn inward and let go.",
        cta: "Listen now",
        href: "/en/meditations",
        image: "/images/home/meditations/sunrise-meadow.jpg",
        imageAlt: "A meadow at sunrise",
      },
    ],
  },
};

const content: Partial<Record<Locale, HomeSections>> = { en, he };

export function getHomeSections(locale: Locale): HomeSections | undefined {
  return content[locale];
}
