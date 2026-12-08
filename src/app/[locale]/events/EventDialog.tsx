"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

/*
 * The large popup for an event on the board. The page renders it when the
 * address asks for an event (/events?e=<slug>), so the link can be shared.
 * Closing (the X, Esc or a click outside) goes back to the plain board.
 */
export function EventDialog({
  closeHref,
  closeLabel,
  children,
}: {
  closeHref: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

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
    </dialog>
  );
}
