import { LEVELS } from "@/features/river-crossing/logic";
import { getIntlLocale } from "@/i18n/languages";
import { useTranslation } from "react-i18next";

/* How hard a level is (0005), always with one decimal. */
export function useScoreText(level: number): string {
  const { i18n } = useTranslation();

  return new Intl.NumberFormat(getIntlLocale(i18n.language), {
    minimumFractionDigits: 1,
  }).format(LEVELS[level].score);
}
