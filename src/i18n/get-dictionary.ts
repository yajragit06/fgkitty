import type { Locale } from "./config";
import en, { type Dictionary } from "./en";
import ms from "./ms";

const dictionaries: Record<Locale, Dictionary> = { en, ms };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
