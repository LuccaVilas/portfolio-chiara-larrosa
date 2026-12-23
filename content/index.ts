import type { Dictionary, Locale } from "./dictionary";
import { en } from "./en";
import { es } from "./es";

export const dictionaries: Record<Locale, Dictionary> = { es, en };
