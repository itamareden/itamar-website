"use client";

import { track } from "@vercel/analytics";
import { useActionState, useEffect } from "react";
import { previousPage } from "@/components/PageTrail/PageTrail";
import { subscribe, type SignupState } from "../actions";
import styles from "../page.module.css";

type SignupFormProps = {
  text: {
    emailLabel: string;
    emailPlaceholder: string;
    button: string;
    note: string;
    newsletter: string;
    success: string;
    failed: string;
  };
};

const initialState: SignupState = { status: "idle" };

/*
 * A client component because it shows the result of the submission
 * (useActionState keeps the action's last answer, and `pending` is true
 * while it runs).
 */
export function SignupForm({ text }: SignupFormProps) {
  const [state, formAction, pending] = useActionState(subscribe, initialState);

  // Adds the visitor's time zone (e.g. "Asia/Jerusalem") as the form is
  // sent, so day 1 arrives at 6:00 their time. Only the browser knows it.
  function submit(formData: FormData) {
    formData.set("timeZone", Intl.DateTimeFormat().resolvedOptions().timeZone);
    formAction(formData);
  }

  // Count the sign-up: in Vercel Analytics with the page they came from
  // (e.g. "/sessions"), and as a "Lead" for the Meta Pixel when it runs.
  // Neither gets the email address.
  useEffect(() => {
    if (state.status !== "success") return;
    track("Challenge sign-up", { from: previousPage() });
    window.fbq?.("track", "Lead");
  }, [state.status]);

  if (state.status === "success") {
    return (
      <p className={styles.message} role="status">
        {text.success}
      </p>
    );
  }

  return (
    <form action={submit} className={styles.form}>
      <div className={styles.signupRow}>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-label={text.emailLabel}
          placeholder={text.emailPlaceholder}
          className={styles.input}
        />
        <button type="submit" className={styles.button} disabled={pending}>
          {text.button}
        </button>
      </div>
      <p className={styles.signupNote}>{text.note}</p>
      {/* Optional and unticked: updates are a separate choice from the challenge. */}
      <label className={styles.consent}>
        <input type="checkbox" name="newsletter" />
        <span>{text.newsletter}</span>
      </label>
      {state.status === "failed" && (
        <p className={styles.message} role="status">
          {text.failed}
        </p>
      )}
    </form>
  );
}
