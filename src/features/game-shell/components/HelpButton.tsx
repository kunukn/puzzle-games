import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CircleHelp } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { TitleButton } from "./TitleButton";

type Props = {
  /* The game's name, as the popover's title. */
  title: string;
  /* How to play: pictures first, a few words beside each. */
  children: ReactNode;
  /* For a game that opens it by itself; without them the button does it all. */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
};

/*
 * A game's "?" button: a popover with the rules. Each game fills it with pictures, since many players can't read.
 */
export function HelpButton({ title, children, isOpen, onOpenChange }: Props) {
  const { t } = useTranslation();

  return (
    <Popover open={isOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <TitleButton label={t("help.button")}>
          <CircleHelp aria-hidden />
        </TitleButton>
      </PopoverTrigger>
      <HelpPopoverContent>
        <PopoverHeader>
          <PopoverTitle className="text-base font-semibold">
            {title}
          </PopoverTitle>
        </PopoverHeader>
        {children}
      </HelpPopoverContent>
    </Popover>
  );
}

/* The card an explanation opens in. It scrolls if the window is too short. */
export function HelpPopoverContent(
  props: Omit<ComponentProps<typeof PopoverContent>, "className">,
) {
  return (
    <PopoverContent
      collisionPadding={16}
      // max-w keeps the same 16px gutter as collisionPadding on a 320px phone.
      className="max-h-(--radix-popover-content-available-height) w-80 max-w-[calc(100vw-2rem)] gap-4 overflow-y-auto p-4"
      {...props}
    />
  );
}
