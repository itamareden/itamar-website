import type { Metadata } from "next";
import { breathingLifeData } from "@/content/structured-data";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { getSeo } from "@/content/seo";
import Image from "next/image";
import { HeroImage } from "@/components/HeroImage/HeroImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Emphasis } from "@/components/Emphasis/Emphasis";
import { courses, getCourse, type Course } from "@/content/courses";
import { getDictionary } from "@/dictionaries";
import { getLocale } from "@/i18n/get-locale";
import { Trailer } from "./Trailer";
import styles from "./page.module.css";

// One page per course, built ahead of time for each language.
export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}

// Any other address under /courses/ is a 404.
export const dynamicParams = false;

async function findCourse(params: PageProps<"/[locale]/courses/[slug]">["params"]) {
  const { slug } = await params;
  return getCourse(slug);
}

export async function generateMetadata(props: PageProps<"/[locale]/courses/[slug]">): Promise<Metadata> {
  const course = await findCourse(props.params);
  if (!course) return {};
  const locale = await getLocale();
  if (course.slug === "breathing-life") return getSeo("breathingLife", locale);
  const dict = await getDictionary();
  const c = course.content[locale];
  return { title: `${c.hero.title} | ${dict.site.name}`, description: c.description };
}

// Opens the course on Udemy, in a new tab.
function EnrolButton({ course, label, className }: { course: Course; label: string; className: string }) {
  return (
    <a href={course.settings.enrolUrl} target="_blank" rel="noopener" className={className}>
      {label}
    </a>
  );
}

// A small gift box, line-drawn like the site's other icons.
function GiftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M5 12v8h14v-8M12 8v12M12 8S10.5 3.5 8 4.5 9 8 12 8Zm0 0s1.5-4.5 4-3.5S15 8 12 8Z" />
    </svg>
  );
}

// The trailer, or a quiet placeholder until its YouTube id is set.
function TrailerOrSoon({ course, label, soon }: { course: Course; label: string; soon: string }) {
  const id = course.settings.trailerYoutubeId;
  if (id)
    return <Trailer id={id} label={label} title={course.settings.trailerTitle} channel={course.settings.trailerChannel} />;
  return (
    <div className={styles.trailer}>
      <p className={styles.trailerSoon}>{soon}</p>
    </div>
  );
}

export default async function CoursePage(props: PageProps<"/[locale]/courses/[slug]">) {
  const course = await findCourse(props.params);
  if (!course) notFound();
  const locale = await getLocale();
  const c = course.content[locale];

  return (
    <>
      {/* The opening: what the course gives, the enrol button and the trailer. */}
      {/* data-hero="light": the header lies on the pale photo in dark text. */}
      <section className={styles.hero} data-full-bleed data-hero="light">
        <HeroImage
          src={course.settings.heroImage}
          alt=""
          fill
          sizes="100vw"
          quality={90}
          loading="eager"
          fetchPriority="high"
          className={styles.heroImage}
        />
        <div className={`${styles.inner} ${styles.heroContent}`}>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <p className={styles.kicker}>{c.hero.eyebrow}</p>
            <h1 className={styles.title}>
              <span lang="en" dir="ltr">
                {c.hero.title}
              </span>
              <em>{c.hero.emphasis}</em>
            </h1>
            <p className={styles.lead}>{c.hero.lead}</p>
            <EnrolButton course={course} label={c.hero.button} className={styles.button} />
            <ul className={styles.facts}>
              {c.hero.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
          <TrailerOrSoon course={course} label={c.hero.trailerLabel} soon={c.hero.trailerSoon} />
        </div>

        {/* The gift note, centred under the text and the trailer. */}
        {c.gift && (
          <p className={styles.gift}>
            <GiftIcon />
            <span>
              {c.gift.text} <Link href={`/${locale}${c.gift.path}`}>{c.gift.link}</Link>
            </span>
          </p>
        )}
        </div>
      </section>

      {/* What it gives: four outcomes, each with its hand drawing. */}
      <section className={styles.gains}>
        <header className={styles.center}>
          <p className={styles.kicker}>{c.gains.kicker}</p>
          <h2 className={styles.sectionTitle}>
            {c.gains.title} <em>{c.gains.emphasis}</em>
          </h2>
          <p className={styles.sectionLead}>{c.gains.lead}</p>
        </header>
        <ul className={styles.gainList} data-stagger>
          {c.gains.items.map((item) => (
            <li key={item.title} className={styles.gain}>
              <span className={styles.gainDrawing}>
                <Image src={item.image} alt="" fill sizes="12rem" />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Inside: the four stages in one compact block. */}
      <section className={styles.inside}>
        <header className={styles.center}>
          <p className={styles.kicker}>{c.inside.kicker}</p>
          <h2 className={styles.sectionTitle}>
            {c.inside.title} <em>{c.inside.emphasis}</em>
          </h2>
        </header>
        <ol className={styles.stages}>
          {c.inside.sections.map((section) => (
            <li key={section.title} className={styles.stage}>
              <div>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </div>
              <p className={styles.stageMeta}>
                <span>{section.lessons}</span>
                <span>{section.length}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className={styles.techniques}>{c.inside.techniques}</p>
      </section>

      {/* Udemy reviews, in English on both pages. */}
      <section className={`${styles.wash} ${styles.reviewsBand}`} data-full-bleed>
        <div className={styles.inner}>
          <header className={styles.center}>
            <p className={styles.kicker}>{c.reviews.kicker}</p>
            <h2 className={styles.sectionTitle}>
              {c.reviews.title} <em>{c.reviews.emphasis}</em>
            </h2>
          </header>
          <ul className={styles.reviews} data-stagger>
            {c.reviews.items.map((review) => (
              // The whole card in English, so the name lines up with the text.
              <li key={review.name} className={styles.review} lang="en" dir="ltr">
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>
                <blockquote>
                  <p>{review.text}</p>
                </blockquote>
                <p className={styles.reviewName}>{review.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions. */}
      <section className={styles.faq}>
        <h2 className={styles.sectionTitle}>{c.faq.title}</h2>
        {c.faq.items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            {item.answer.map((paragraph) => (
              <p key={paragraph}>
                <Emphasis text={paragraph} />
              </p>
            ))}
          </details>
        ))}
        <p className={styles.faqNote}>{c.faq.note}</p>
      </section>

      {/* The closing band: one line and the button again. */}
      <section className={`${styles.dark} ${styles.closing}`} data-full-bleed>
        <div className={`${styles.inner} ${styles.center}`}>
          <h2 className={styles.sectionTitle}>
            {c.closing.title} <em>{c.closing.emphasis}</em>
          </h2>
          <p className={styles.closingText}>{c.closing.text}</p>
          <EnrolButton course={course} label={c.hero.button} className={styles.buttonLight} />
          <p className={styles.closingNote}>{c.closing.note}</p>
        </div>
      </section>
      {course.slug === "breathing-life" && <JsonLd data={breathingLifeData(locale, course.settings.enrolUrl, c.faq.items)} />}
    </>
  );
}
