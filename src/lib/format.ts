import type { Locale } from "@/i18n/ui";

export const formatDate = (locale: Locale, date: string) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(date));
