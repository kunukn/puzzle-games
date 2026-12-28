import { getIntlLocale } from "@/i18n/languages";
import { useTranslation } from "react-i18next";

/* A level's difficulty score (0005), always with one decimal. */
export function useScoreText(score: number): string {
  const { i18n } = useTranslation();

  return new Intl.NumberFormat(getIntlLocale(i18n.language), {
    minimumFractionDigits: 1,
  }).format(score);
}
