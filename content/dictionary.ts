import type { FloorId, RoomId, SheetId } from "./house";

export type Locale = "es" | "en";

type Entry = { title: string; place: string; period: string; detail?: string };

/** Cada idioma tiene que completar este contrato; si falta un texto, no compila. */
export type Dictionary = {
  locale: Locale;
  meta: { title: string; description: string };
  skipLink: string;
  nav: {
    label: string;
    project: string;
    drawings: string;
    profile: string;
    contact: string;
    switchLanguage: string;
  };
  hero: {
    role: string;
    intro: string;
    cta: string;
    drawingAlt: string;
    sliderLabel: string;
    sliderValue: (percent: number) => string;
  };
  project: {
    title: string;
    summary: string;
    facade: string;
    facts: { term: string; value: string }[];
  };
  tour: {
    title: string;
    intro: string;
    planLabel: string;
    floors: Record<FloorId, string>;
    rooms: Record<RoomId, { name: string; text: string; alt: string }>;
    enlarge: (room: string) => string;
  };
  lightbox: { close: string; previous: string; next: string };
  sheets: {
    title: string;
    intro: string;
    tablist: string;
    names: Record<SheetId, string>;
    stage: string;
    hintStart: string;
    hintEnd: string;
    hintRestart: string;
    zoomIn: string;
    zoomOut: string;
    clear: string;
  };
  profile: {
    title: string;
    portraitAlt: string;
    text: string;
    experience: string;
    jobs: Entry[];
    education: string;
    studies: Entry[];
    tools: string;
    toolGroups: { term: string; value: string }[];
  };
  contact: {
    title: string;
    copy: string;
    copied: string;
    phone: string;
    cv: string;
  };
};
