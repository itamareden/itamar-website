"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

/*
 * An event's day and time. For an event with an exact start (`startsAt`, in
 * UTC), the visitor sees it in their own time zone, named by the browser
 * ("Thu 10 Dec · 15:00 Israel Time · 45 min"). Until the browser has worked that out, and for events
 * without an exact start, it shows the written `when`.
 */
export function EventWhen({
  when,
  startsAt,
  minutes,
  locale,
}: {
  when: string;
  startsAt?: string;
  minutes?: number;
  locale: Locale;
}) {
  const [local, setLocal] = useState<string | null>(null);

  useEffect(() => {
    if (!startsAt) return;
    const parts = new Intl.DateTimeFormat(locale === "he" ? "he-IL" : "en-GB", {
      // Hebrew in full ("שני 14 בדצמבר"), as the written dates are; English short ("Mon 14 Dec").
      weekday: locale === "he" ? "long" : "short",
      day: "numeric",
      month: locale === "he" ? "long" : "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZoneName: "longGeneric",
    }).formatToParts(new Date(startsAt));
    const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
    const day =
      locale === "he"
        ? `${part("weekday").replace(/^יום /, "")} ${part("day")} ב${part("month")}`
        : `${part("weekday")} ${part("day")} ${part("month")}`;
    const time = `${part("hour")}:${part("minute")}`;
    const zone = part("timeZoneName");
    const length = minutes ? ` · ${minutes} ${locale === "he" ? "דק׳" : "min"}` : "";
    setLocal(`${day} · ${time} ${zone}${length}`);
  }, [startsAt, minutes, locale]);

  return <>{local ?? when}</>;
}
