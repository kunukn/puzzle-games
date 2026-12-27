import { cn } from "@/utils/cn";
import { Shovel } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = { used: number; max: number };

/*
 * The dig budget as shovels: used ones fade, so the count needs no reading.
 * Seven of them must fit beside the dock's two buttons at 360px.
 */
export function DigsLeft({ used, max }: Props) {
  const { t } = useTranslation();

  return (
    <p className="flex justify-center gap-1">
      {Array.from({ length: max }, (_, index) => (
        <Shovel
          key={index}
          aria-hidden
          className={cn(
            "size-6 text-amber-700 transition-opacity dark:text-amber-400",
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
