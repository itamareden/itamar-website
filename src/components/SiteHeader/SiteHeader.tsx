import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";
import { MobileMenu } from "@/components/MobileMenu/MobileMenu";
import { getDictionary, type Dictionary } from "@/dictionaries";
import { getLocale } from "@/i18n/get-locale";
import { NavList } from "./NavList";
import { ScrollHeader } from "./ScrollHeader";
import styles from "./SiteHeader.module.css";

// Order of the links in the nav. Labels come from the dictionary,
// so each entry is a key of dict.nav plus the path it links to.
// `note` is an optional small label shown with the link (e.g. "free").
const navItems: { key: keyof Dictionary["nav"]; path: string; note?: keyof Dictionary["nav"] }[] = [
  { key: "about", path: "/about" },
  { key: "sessions", path: "/sessions" },
  { key: "events", path: "/events" },
  { key: "challenge", path: "/challenge", note: "challengeNote" },
  { key: "courses", path: "/courses" },
  { key: "practices", path: "/meditations" },
  { key: "contact", path: "/contact" },
];

export async function SiteHeader() {
  const locale = await getLocale();
  const dict = await getDictionary();

  // Ready-made links, used by both the desktop nav and the mobile menu.
  // An empty label hides its link (e.g. Events in English for now).
  const links = navItems
    .map(({ key, path, note }) => ({
      href: `/${locale}${path}`,
      label: dict.nav[key],
      note: note ? dict.nav[note] : undefined,
    }))
    .filter((link) => link.label);

  return (
    <ScrollHeader className={styles.header}>
      <div className={styles.inner}>
        <Link href={`/${locale}`} className={styles.name}>
          {/* The brass ring of Itamar's necklace: the site's mark. */}
          <Image src="/images/brand/ring-shine.png" alt="" width={64} height={64} sizes="4rem" loading="eager" className={styles.mark} />
          {dict.site.name}
        </Link>

        {/* Wide screens: the full nav and the language switcher. */}
        <nav className={styles.nav}>
          <NavList links={links} />
        </nav>
        <LanguageSwitcher className={styles.desktopOnly} />

        {/* Small screens: a menu button instead. */}
        <MobileMenu items={links} openLabel={dict.menu.open} closeLabel={dict.menu.close} />
      </div>
    </ScrollHeader>
  );
}
