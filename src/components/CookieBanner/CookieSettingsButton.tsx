"use client";

import { openCookieSettings } from "./CookieBanner";
import styles from "./CookieBanner.module.css";

// On the privacy page: brings the cookie card back so a choice can be changed.
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className={styles.settings} onClick={openCookieSettings}>
      {label}
    </button>
  );
}
