import type { Metadata } from "next";
import { challengeData } from "@/content/structured-data";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { getSeo } from "@/content/seo";
import Image from "next/image";
import { HeroImage } from "@/components/HeroImage/HeroImage";
import Link from "next/link";
import { connection } from "next/server";
import { getChallenge } from "@/content/challenge";
import { getDirection, type Locale } from "@/i18n/config";
import { getLocale } from "@/i18n/get-locale";
import { Emphasis } from "@/components/Emphasis/Emphasis";
import { Heading } from "./_components/Heading";
import { RingList } from "./_components/RingList";
import { SignupForm } from "./_components/SignupForm";
import { WhatsAppIcon } from "./_components/WhatsAppIcon";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return getSeo("challenge", await getLocale());
}

// "2026-11-08" → "Sunday, 8 November" / "יום ראשון, 8 בנובמבר".
// The date is read as UTC so it can't shift a day with the server's time zone.
function formatDate(isoDate: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

// Whole days from today in Israel to "2026-11-08": 0 on the day itself,
// negative once it has passed. ("en-CA" formats dates as YYYY-MM-DD.)
function daysUntil(isoDate: string) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(new Date());
  return Math.round((Date.parse(isoDate) - Date.parse(today)) / 86_400_000);
}

export default async function ChallengePage() {
  const locale = await getLocale();
  const c = getChallenge(locale);
  const { mode, startDate, whatsappUrl } = c.settings;
  const steps = mode === "group" ? c.group.steps : c.email.steps;
  const faq = c.faq.items.filter((item) => !item.mode || item.mode === mode);

  // The group's start date while it's still ahead (today counts); null when
  // there's no date or it has passed, so the page never shows an old date.
  // Counting days depends on today, so the page is then rendered per visit.
  let nextStart: { date: string; daysLeft: number } | null = null;
  if (mode === "group" && startDate) {
    await connection();
    const daysLeft = daysUntil(startDate);
    if (daysLeft >= 0) nextStart = { date: startDate, daysLeft };
  }

  // The WhatsApp button. While the invite link isn't set, it renders without
  // an href: it still shows, but isn't a working link.
  const joinButton = (className: string) => (
    <a
      href={whatsappUrl || undefined}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <WhatsAppIcon className={styles.buttonIcon} />
      {c.group.button}
    </a>
  );

  // The light button on the dark bands: the WhatsApp link in group mode;
  // in email mode, a jump back to the sign-up card at the top.
  const joinOrSignup = (label: string) =>
    mode === "group" ? (
      joinButton(`${styles.button} ${styles.buttonLight}`)
    ) : (
      <a href="#join" className={`${styles.button} ${styles.buttonLight}`}>
        {label}
      </a>
    );

  // When the next group starts, for the card and the hero's action line.
  const groupStart = nextStart ? (
    <>
      {c.group.starts} <b>{formatDate(nextStart.date, locale)}</b>
    </>
  ) : (
    c.group.startsSoon
  );

  return (
    <>
      {/* Photo with the headline. Group mode: the action card overlaps the
          photo's bottom edge (on wide screens the button sits on the photo
          instead). Email mode: the sign-up form sits on the photo, in a
          see-through dark box under the text. */}
      <section data-full-bleed data-hero className={mode === "group" ? styles.heroGroup : styles.heroEmail}>
        <div className={styles.photo}>
          <HeroImage
            src="/images/challenge/hero.jpg"
            alt={c.hero.imageAlt}
            fill
            // On a phone the wide photo fills a tall area, so it shows about
            // three screen-widths wide; ask for an image that large.
            sizes="(max-width: 45rem) 330vw, 100vw"
            quality={90}
            loading="eager"
            fetchPriority="high"
            className={styles.photoImage}
          />
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>{c.hero.eyebrow}</p>
            <h1 className={styles.heroTitle}>
              <Heading heading={c.hero.heading} />
            </h1>
            <p className={styles.heroLead}>{c.hero.text}</p>
            {mode === "group" && (
              <div className={styles.heroAction}>
                <p className={styles.heroWhen}>
                  <span className={styles.heroWhenTitle}>{groupStart}</span>
                  {c.group.meta}
                </p>
                {joinButton(styles.button)}
              </div>
            )}
            {mode === "email" && (
              <div className={styles.heroSignup} id="join">
                <p className={styles.cardTitle}>{c.email.title}</p>
                <p className={styles.cardMeta}>{c.email.meta}</p>
                <SignupForm text={c.email} />
              </div>
            )}
          </div>
        </div>

        <div className={styles.cardRow}>
          {mode === "group" && (
            <div className={`${styles.card} ${styles.cardInline}`} id="join">
              <div>
                <p className={styles.cardTitle}>{groupStart}</p>
                <p className={styles.cardMeta}>{c.group.meta}</p>
              </div>
              {joinButton(styles.button)}
            </div>
          )}

          <ul className={styles.facts}>
            {c.hero.facts.map((fact) => (
              <li key={fact.label}>
                <span className={styles.factValue}>{fact.value}</span>
                <span className={styles.factLabel}>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.washBand} ${styles.isThisYouBand}`} data-full-bleed>
        <div className={styles.isThisYou}>
          <h2 className={styles.sectionTitle}>
            <Heading heading={c.isThisYou.heading} />
          </h2>
          <RingList items={c.isThisYou.items} />
          <p className={styles.isThisYouText}>
            <Emphasis text={c.isThisYou.text} />
          </p>
        </div>
      </section>

      <section className={styles.note}>
        <h2 className={styles.noteOpening}>
          <Heading heading={c.note.heading} />
        </h2>
        {c.note.text.map((paragraph) => (
          <p key={paragraph}>
            <Emphasis text={paragraph} />
          </p>
        ))}
        <p className={styles.noteClosing}>
          <Emphasis text={c.note.closing} />
        </p>
      </section>

      <section className={styles.takeaways} data-full-bleed>
        <div className={styles.takeawaysInner}>
          <p className={styles.takeawaysKicker}>{c.takeaways.kicker}</p>
          <h2 className={styles.sectionTitle}>
            <Heading heading={c.takeaways.heading} />
          </h2>
          <p className={styles.takeawaysText}>{c.takeaways.text}</p>
          <ul className={styles.tools}>
            {c.takeaways.items.map((item) => (
              <li key={item.label}>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <div className={styles.takeawaysAction}>{joinOrSignup(c.email.button)}</div>
        </div>
      </section>

      <section className={`${styles.washBand} ${styles.mythsBand}`} data-full-bleed>
        <div className={`${styles.inner} ${styles.mythsInner}`}>
          <p className={styles.kicker}>{c.misconceptions.kicker}</p>
          <h2 className={styles.sectionTitle}>
            <Heading heading={c.misconceptions.heading} />
          </h2>
          <ul className={styles.myths} data-stagger>
            {c.misconceptions.items.map((item) => (
              <li key={item.myth}>
                <h3>
                  <q>{item.myth}</q>
                </h3>
                <p>{item.truth}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.how}`}>
        <p className={styles.kicker}>{c.how.kicker}</p>
        <h2 className={styles.sectionTitle}>
          <Heading heading={c.how.heading} />
        </h2>
        <ol className={styles.steps} data-stagger>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Who's guiding: the photo on one side, from the top, the story beside it. */}
      <section className={styles.section}>
        <div className={styles.guide}>
          <Image
            src="/images/about/hello.jpg"
            alt={c.guide.imageAlt}
            width={1100}
            height={1622}
            sizes="(max-width: 45rem) 90vw, 30vw"
            className={styles.guideImage}
          />
          <div className={styles.guideBody}>
            <p className={styles.kicker}>{c.guide.kicker}</p>
            <h2 className={styles.sectionTitle}>
              <Heading heading={c.guide.heading} />
            </h2>
            <div className={styles.guideText}>
              {c.guide.text.map((paragraph) => (
                <p key={paragraph}>
                  <Emphasis text={paragraph} />
                </p>
              ))}
              <Link href={`/${locale}/about`} className={styles.guideLink}>
                {c.guide.link} {getDirection(locale) === "rtl" ? "←" : "→"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Questions, on a light sand band so they stand apart from the cream above. */}
      <section className={`${styles.section} ${styles.faqBand}`} data-full-bleed>
        <div className={`${styles.inner} ${styles.faq}`}>
          <h2 className={styles.sectionTitle}>{c.faq.title}</h2>
          {faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.closing} data-full-bleed>
        <div className={styles.inner}>
          <h2 className={styles.sectionTitle}>
            <Heading
              heading={
                mode === "email"
                  ? c.closing.heading
                  : nextStart
                    ? c.group.startsHeading(formatDate(nextStart.date, locale))
                    : c.group.soonHeading
              }
            />
          </h2>
          <p className={styles.closingText}>
            {nextStart
              ? `${c.group.countdown(nextStart.daysLeft)} · ${c.closing.text}`
              : c.closing.text}
          </p>
          {joinOrSignup(c.email.closingButton ?? c.email.button)}
        </div>
      </section>
      <JsonLd data={challengeData(locale, faq)} />
    </>
  );
}
