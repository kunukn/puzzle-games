import { cn } from "@/utils/cn";
import { Shovel } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = { used: number; max: number };

/* The dig budget as shovels: used ones fade, so the count needs no reading. */
export function DigsLeft({ used, max }: Props) {
  const { t } = useTranslation();

  return (
    <p className="flex justify-center gap-1.5">
      {Array.from({ length: max }, (_, index) => (
        <Shovel
          key={index}
          aria-hidden
          className={cn(
            "size-7 text-amber-700 transition-opacity dark:text-amber-400",
            index < used && "opacity-20",
          )}
        />
      ))}
      <span className="sr-only">
        {t("treasureDig.digsLeft", { count: max - used })}
      </span>
    </p>
  );
}
