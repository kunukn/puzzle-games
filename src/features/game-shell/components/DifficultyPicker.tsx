import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = {
  /* How many levels the game has; level 0 shows one star. */
  levels: number;
  value: number;
  onChange: (level: number) => void;
  name: string;
};

/*
 * Native radio group styled as a segmented control: arrow keys
 * for free. Stars instead of level names, so players who can't read
 * still tell the levels apart; the name stays for screen readers + tooltip.
 */
export function DifficultyPicker({ levels, value, onChange, name }: Props) {
  const { t } = useTranslation();

  return (
    <fieldset className="flex rounded-xl bg-card p-1">
      <legend className="sr-only">{t("difficulty.legend")}</legend>
      {Array.from({ length: levels }, (_, level) => {
        const label = t("difficulty.stars", { count: level + 1 });

        return (
          <label
            key={level}
            title={label}
            className="flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-0.5 rounded-lg px-1 text-muted-foreground transition-colors has-checked:bg-selected has-checked:text-warning has-focus-visible:outline-2 has-focus-visible:outline-ring"
          >
            <input
              type="radio"
              name={name}
              value={level}
              checked={value === level}
              onChange={() => onChange(level)}
              className="sr-only"
            />
            {Array.from({ length: level + 1 }, (_, star) => (
              <Star
                key={star}
                aria-hidden
                className="size-5 fill-current narrow:size-4"
              />
            ))}
            <span className="sr-only">{label}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
