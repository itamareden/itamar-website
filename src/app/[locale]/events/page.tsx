import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSeo } from "@/content/seo";
import { getEventList, getEvents, eventHref, splitBoard, tagOf, type BoardEvent } from "@/content/events";
import { getLocale } from "@/i18n/get-locale";
import { EventWhen } from "@/components/EventWhen/EventWhen";
import { EventDialog } from "./EventDialog";
import styles from "./page.module.css";

// Splits the dated events into rails of three (four become three and one).
function rows<T>(items: T[]): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += 3) out.push(items.slice(i, i + 3));
  return out;
}

type Props = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

// Dev server only: /events?demo=4 previews the board with sample events
// (&featured=1 puts the first sample on top).
async function demo(searchParams: Props["searchParams"]): Promise<[number, boolean]> {
  const p = await searchParams;
  return [Number(p.demo) || 0, p.featured === "1"];
}

// The event a popup link (/events?e=<slug>) asks for, if it is on the board.
async function openEvent(searchParams: Props["searchParams"], list: BoardEvent[]) {
  const slug = (await searchParams).e;
  return list.find((e) => e.slug === slug && e.opens === "popup");
}

// A popup link shares the event's own title and text in its WhatsApp preview.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const locale = await getLocale();
  const base = getSeo("events", locale);
  const event = await openEvent(searchParams, getEventList(locale, ...(await demo(searchParams))));
  if (!event) return base;
  const title = `${event.title} · ${event.when} | ${getEvents(locale).site}`;
  // A chosen preview (or a flyer's crop) is 1200×630; a photo goes as it is.
  const og = event.og ?? event.poster?.og;
  const images = og
    ? [{ url: og, width: 1200, height: 630 }]
    : event.image
      ? [{ url: event.image.src }]
      : base.openGraph?.images;
  return {
    ...base,
    title,
    description: event.summary,
    // The event's own address, so apps that re-read og:url keep this preview.
    openGraph: {
      ...base.openGraph,
      url: `${String(base.openGraph?.url ?? `/${locale}/events`)}?e=${event.slug}`,
      title,
      description: event.summary,
      images,
    },
    twitter: { ...base.twitter, title, description: event.summary },
  };
}

// The events board: one event large and dark on top (the featured one, or
// else the weekly session), the rest as cards hanging from brass rails.
// A card opens its popup or its own page, as the event says.
export default async function EventsPage({ searchParams }: Props) {
  const locale = await getLocale();
  const t = getEvents(locale);
  const list = getEventList(locale, ...(await demo(searchParams)));
  const { top, board } = splitBoard(list);
  const open = await openEvent(searchParams, list);

  // Dev server only: preview links keep the sample events (?demo=…).
  const params = await searchParams;
  const keep =
    process.env.NODE_ENV === "development" && params.demo
      ? `&demo=${params.demo}${params.featured ? `&featured=${params.featured}` : ""}`
      : "";
  const board_ = `/${locale}/events${keep ? `?${keep.slice(1)}` : ""}`;
  const href = (e: BoardEvent) => eventHref(e, locale, keep);
  // The strip's date: a dated event's day and month, a weekly one's day
  // ("Thursdays", "ימי חמישי").
  const glanceWhen = (e: BoardEvent) => {
    const tag = tagOf(e, locale);
    return e.weekly || !tag ? e.when.replace(/\s*\d.*$/, "") : `${tag.big} ${tag.small}`;
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.intro}>{t.intro}</p>
      </header>

      {list.length >= 4 && (
        <nav className={styles.glance} aria-label={t.glance}>
          <h2 className={styles.sectionTitle}>{t.glance}</h2>
          <ul className={styles.glanceList}>
            {[top, ...board].filter((e) => e !== undefined).map((e) => (
              <li key={e.slug}>
                <a
                  href={`#${e === top ? "top-event" : e.slug}`}
                  className={`${styles.glanceItem} ${e === top ? styles.glanceTop : ""}`}
                 
                >
                  <span className={styles.glanceWhen}>{glanceWhen(e)}</span>
                  <span className={styles.glanceTitle}>{e.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {top && (
        <section id="top-event" className={styles.section} aria-labelledby="top-title">
          <h2 id="top-title" className={styles.sectionTitle}>
            {top.weekly ? t.weekly : t.featured}
          </h2>
          <Link href={href(top)} scroll={false} className={styles.weekly}>
            <div className={styles.weeklyText}>
              <p className={styles.weeklyLabel}>{top.label}</p>
              <h3 className={styles.weeklyTitle}>{top.title}</h3>
              <p className={styles.weeklyWhen}>
                <EventWhen when={top.when} startsAt={top.startsAt} minutes={top.minutes} locale={locale} />
              </p>
              <p className={styles.weeklySummary}>{top.summary}</p>
              <span className={styles.weeklyMore}>{t.more}</span>
            </div>
            {top.image && (
              <div className={styles.weeklyImage}>
                <Image src={top.image.src} alt={top.image.alt} fill sizes="(min-width: 48rem) 40vw, 100vw" />
              </div>
            )}
          </Link>
        </section>
      )}

      <section className={styles.section} aria-labelledby="upcoming">
        <h2 id="upcoming" className={styles.sectionTitle}>
          {t.upcoming}
        </h2>
        {board.length === 0 ? (
          <p className={styles.empty}>{t.empty}</p>
        ) : (
          rows(board).map((row, r) => (
            <div key={r} className={styles.railBox}>
              <span className={styles.rod} aria-hidden="true" />
              <ul className={styles.rail} data-count={row.length} data-stagger>
                {row.map((e, i) => {
                  const tag = tagOf(e, locale);
                  return (
                    <li key={e.slug} id={e.slug} className={styles.hang} data-sway={(r + i) % 3}>
                      <span className={styles.thread} aria-hidden="true" />
                      <span className={styles.ring} aria-hidden="true" />
                      <Link href={href(e)} scroll={false} className={styles.card}>
                        {tag && (
                          <span className={styles.tag} aria-hidden="true">
                            <span className={styles.tagBig}>{tag.big}</span>
                            <span className={styles.tagSmall}>{tag.small}</span>
                          </span>
                        )}
                        {e.free && <span className={`${styles.free} ${styles.freeOnCard}`}>{t.free}</span>}
                        {e.image && (
                          <div className={styles.cardImage}>
                            <Image src={e.image.src} alt={e.image.alt} fill sizes="(min-width: 48rem) 33vw, 100vw" />
                          </div>
                        )}
                        <div className={styles.cardText}>
                          <p className={styles.label}>{e.label}</p>
                          <h3 className={styles.cardTitle}>{e.title}</h3>
                          <p className={styles.when}>
                            <EventWhen when={e.when} startsAt={e.startsAt} minutes={e.minutes} locale={locale} />
                          </p>
                          <p className={styles.summary}>{e.summary}</p>
                          <span className={styles.more}>{t.more}</span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </section>

      {open && (
        <EventDialog slug={open.slug} closeHref={board_} closeLabel={t.close}>
          <div className={styles.popup}>
            {open.poster ? (
              <div className={`${styles.popupImage} ${styles.popupPoster}`} style={{ aspectRatio: open.poster.ratio }} data-short={open.poster.ratio ? true : undefined}>
                <Image src={open.poster.src} alt={open.poster.alt} fill quality={90} sizes="(min-width: 100rem) 46rem, (min-width: 64rem) 50vw, 100vw" />
              </div>
            ) : (
              open.image && (
                <div className={styles.popupImage}>
                  <Image src={open.image.src} alt={open.image.alt} fill sizes="(min-width: 48rem) 40vw, 100vw" />
                </div>
              )
            )}
            <div className={styles.popupText}>
              {open.free && <span className={`${styles.free} ${styles.freeLarge}`}>{t.free}</span>}
              <p className={styles.label}>{open.label}</p>
              <h2 className={styles.popupTitle}>{open.title}</h2>
              <p className={styles.popupWhen}>
                <EventWhen when={open.when} startsAt={open.startsAt} minutes={open.minutes} locale={locale} />
              </p>
              <p className={styles.popupSummary}>{open.summary}</p>
              {open.about?.map((paragraph) => (
                <p key={paragraph} className={styles.popupSummary}>
                  {paragraph}
                </p>
              ))}
              {open.expect && (
                <div className={styles.expect}>
                  <h3 className={styles.expectTitle}>{open.expect.title}</h3>
                  <ul className={styles.expectList}>
                    {open.expect.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {open.feel && (
                <dl className={styles.feel}>
                  {open.feel.map((f) => (
                    <div key={f.word} className={styles.feelRow}>
                      <dt className={styles.feelWord}>{f.word}</dt>
                      <dd className={styles.feelText}>
                        <span className={styles.feelLine}>{f.line}</span>
                        <span className={styles.feelSub}>{f.sub}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {open.practical && (
                <div className={styles.expect}>
                  <h3 className={styles.expectTitle}>{open.practical.title}</h3>
                  <ul className={styles.expectList}>
                    {open.practical.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {open.note && <p className={styles.popupNote}>{open.note}</p>}
              {open.actions && (
                <div className={styles.actions}>
                  {open.actions.map((a) => (
                    <a key={a.href} href={a.href} className={styles.action} target="_blank" rel="noopener noreferrer">
                      {a.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </EventDialog>
      )}
    </div>
  );
}
