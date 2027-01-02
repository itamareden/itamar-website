import type { CSSProperties } from "react";
import { HeroImage } from "@/components/HeroImage/HeroImage";
import { getLocale } from "@/i18n/get-locale";
import styles from "../practice.module.css";

// The strip of each page. `position` is the part of the photo that stays in view
// (object-position).
type Strip = { src: string; position: string };
const CLOSING: Strip = { src: "/images/challenge/mountain-flowers.jpg", position: "50% 63%" };
const DAY_PHOTOS: Record<number, Strip> = {
  1: { src: "/images/challenge/forest-rays.jpg", position: "50% 62%" },
  2: { src: "/images/challenge/golden-forest.jpg", position: "50% 46%" },
  3: { src: "/images/challenge/misty-mountains.jpg", position: "50% 50%" }, // the clouds, like thoughts
  4: { src: "/images/challenge/dancer.jpg", position: "50% 50%" },
  5: { src: "/images/challenge/ocean-wave.jpg", position: "50% 62%" },
};

/*
 * The photo under the header. The welcome page opens with a tall one of someone
 * meditating at sunrise; the day and closing pages get a slim strip.
 * English only for now: the Hebrew pages are live and keep their look.
 * The photographers are listed in src/content/credits.ts.
 */
export async function PageBanner({ welcome = false, day }: { welcome?: boolean; day?: number }) {
  if ((await getLocale()) !== "en") return null;

  const strip = (day && DAY_PHOTOS[day]) || CLOSING;

  return (
    <div
      className={welcome ? `${styles.banner} ${styles.bannerWelcome}` : styles.banner}
      // The welcome photo is placed in the CSS.
      style={welcome ? undefined : ({ "--strip-position": strip.position } as CSSProperties)}
      data-full-bleed
    >
      <HeroImage
        src={welcome ? "/images/challenge/sunrise-deck.jpg" : strip.src}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className={styles.bannerImage}
      />
    </div>
  );
}
