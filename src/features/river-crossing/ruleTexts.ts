import type { TFunction } from "i18next";
import { isTheft } from "./engine/cast";
import type { Rule } from "./engine/rules";

/* A rule in words: the rule itself first, then what keeps it from happening. */
export function ruleTexts(
  t: TFunction,
  rule: Rule,
): [rule: string, ...exceptions: string[]] {
  switch (rule.type) {
    case "pair": {
      const { pair, guard } = rule;

      return [
        t(`riverCrossing.eats.${pair.key}`),
        ...(guard ? [t(`riverCrossing.guards.${guard}`)] : []),
        ...(isTheft(pair) ? [t("riverCrossing.help.raccoon")] : []),
      ];
    }
    case "rides":
      return [t(`riverCrossing.rides.${rule.carrier}`)];
    case "scare":
      return [
        t(`riverCrossing.help.${rule.kind}`),
        ...(rule.calmer ? [t(`riverCrossing.guards.${rule.calmer}`)] : []),
      ];
    case "needsCompany":
    case "shunsCompany":
    case "needsFood":
    case "hides":
    case "fliesAcross":
    case "crowd":
      return [t(`riverCrossing.help.${rule.kind}`)];
  }
}
