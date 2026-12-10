"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { trackOpened } from "./trackOpened";
import styles from "./page.module.css";

/*
 * The large popup for an event on the board. The page renders it when the
 * address asks for an event (/events?e=<slug>), so the link can be shared.
 * Closing (the X, Esc or a click outside) goes back to the plain board.
 */
export function EventDialog({
  slug,
  closeHref,
  closeLabel,
  children,
}: {
  slug: string;
  closeHref: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // While there is more to read below, the bottom fades and shows an arrow.
    const check = () => {
      const left = dialog.scrollHeight - dialog.scrollTop - dialog.clientHeight;
      dialog.dataset.more = String(left > 8);
    };
    check();
    dialog.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      dialog.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => trackOpened(slug), [slug]);

  const close = () => router.replace(closeHref, { scroll: false });

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      onClose={close}
      // A click on the dim backdrop lands on the dialog itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <button type="button" className={styles.close} aria-label={closeLabel} onClick={() => ref.current?.close()}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      {children}
      <div className={styles.moreBelow} aria-hidden="true">
        <button
          type="button"
          tabIndex={-1}
          onClick={() => ref.current?.scrollBy({ top: ref.current.clientHeight * 0.6, behavior: "smooth" })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
