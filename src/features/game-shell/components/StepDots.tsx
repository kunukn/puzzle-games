import { useTranslation } from "react-i18next";

/*
 * A step count as a row of dots: counting dots needs no reading, not even
 * digits. The count stays for screen readers.
 */
export function StepDots({ steps }: { steps: number }) {
  const { t } = useTranslation();

  return (
    <span className="flex flex-wrap items-center gap-1">
      {Array.from({ length: steps }, (_, index) => (
        <span
          key={index}
          aria-hidden
          className="size-2.5 rounded-full bg-subtle"
        />
      ))}
      <span className="sr-only">{t("highScores.steps", { count: steps })}</span>
    </span>
  );
}
