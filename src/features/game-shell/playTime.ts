import { getIntlLocale } from "@/i18n/languages";

const MAX_SECONDS = 999;

/*
 * A win's time, always in seconds: "32.5s", from a minute on "61s", and never
 * more than "999s". The long form is for screen readers: "32.5 seconds".
 */
export function formatPlayTime(
  ms: number,
  language: string,
  unitDisplay: "narrow" | "long" = "narrow",
): string {
  // Rounded first, so that 59.96 is a minute, and not "60.0s".
  const tenths = Math.round(ms / 100) / 10;
  const isUnderMinute = tenths < 60;
  const fractionDigits = isUnderMinute ? 1 : 0;

  return new Intl.NumberFormat(getIntlLocale(language), {
    style: "unit",
    unit: "second",
    unitDisplay,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(isUnderMinute ? tenths : Math.min(ms / 1000, MAX_SECONDS));
}
