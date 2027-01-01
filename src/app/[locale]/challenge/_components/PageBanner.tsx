import { HeroImage } from "@/components/HeroImage/HeroImage";
import { getLocale } from "@/i18n/get-locale";
import styles from "../practice.module.css";

/*
 * The photo under the header. The welcome page opens with a tall one of someone
 * meditating at sunrise; the day and closing pages get a slim strip of misty
 * mountains. English only for now: the Hebrew pages are live and keep their look.
 */
export async function PageBanner({ welcome = false }: { welcome?: boolean }) {
  if ((await getLocale()) !== "en") return null;

  return (
    <div
      className={welcome ? `${styles.banner} ${styles.bannerWelcome}` : styles.banner}
      data-full-bleed
    >
      <HeroImage
        src={
          welcome
            ? "/images/challenge/sunrise-deck.jpg"
            : "/images/challenge/misty-mountains.jpg"
        }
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
