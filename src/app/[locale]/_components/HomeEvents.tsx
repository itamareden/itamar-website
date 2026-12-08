import Image from "next/image";
import Link from "next/link";
import { eventHref, getEventList, getEvents, splitBoard, tagOf } from "@/content/events";
import type { Locale } from "@/i18n/config";
import { EventWhen } from "@/components/EventWhen/EventWhen";
import { SwipeDots } from "./SwipeDots";
import styles from "./HomeEvents.module.css";

/*
 * "Practise together" on the home page: up to three events as small cards
 * hanging from a brass rod (desktop) or a row to swipe (phones), and a
 * button to the Events page. Shown only from two events.
 *
 * The home page is in search, so the cards carry only the photo, date,
 * title and time (no "In person" or other labels), and the section asks
 * Google not to quote it (data-nosnippet).
 */
export function HomeEvents({ locale, demo = 0 }: { locale: Locale; demo?: number }) {
  const list = getEventList(locale, demo);
  if (list.length < 2) return null;
  const t = getEvents(locale);
  const { top, board } = splitBoard(list);
  const shown = [...(top ? [top] : []), ...board].slice(0, 3);

  return (
    <section className={styles.section} aria-labelledby="home-events" data-nosnippet>
      <div className={styles.head}>
        <div className={styles.headText}>
          <h2 id="home-events" className={styles.title}>
            {t.homeTitle}
          </h2>
          <p className={styles.intro}>{t.homeIntro}</p>
        </div>
        <Link href={`/${locale}/events`} className={styles.button}>
          {t.homeButton}
        </Link>
      </div>

      <div className={styles.wall}>
        <span className={styles.rod} aria-hidden="true" />
        <SwipeDots
          count={shown.length}
          label={t.homeDot}
          rowClass={styles.row}
          dotsClass={styles.dots}
          dotClass={styles.dot}
        >
          {shown.map((e, i) => {
            const tag = tagOf(e, locale);
            return (
              <li key={e.slug} className={styles.hang} data-sway={i % 3}>
                <span className={styles.thread} aria-hidden="true" />
                <span className={styles.ring} aria-hidden="true" />
                <Link href={eventHref(e, locale)} className={styles.card}>
                  {tag && (
                    <span className={styles.tag} aria-hidden="true">
                      <span className={styles.tagBig}>{tag.big}</span>
                      <span className={styles.tagSmall}>{tag.small}</span>
                    </span>
                  )}
                  {e.image && (
                    <span className={styles.image}>
                      <Image src={e.image.src} alt={e.image.alt} fill sizes="(min-width: 48rem) 30vw, 70vw" />
                    </span>
                  )}
                  {e.free && <span className={styles.free}>{t.free}</span>}
                  <span className={styles.cardTitle}>{e.title}</span>
                  <span className={styles.when}>
                    <EventWhen when={e.when} startsAt={e.startsAt} minutes={e.minutes} locale={locale} />
                  </span>
                </Link>
              </li>
            );
          })}
        </SwipeDots>
      </div>
    </section>
  );
}
