"use client";

import { type KeyboardEvent, useRef, useState } from "react";

import { dictionaries } from "@/content";
import type { Locale } from "@/content/dictionary";
import { sheets } from "@/content/house";
import { MeasurableSheet } from "./MeasurableSheet";
import styles from "./SheetViewer.module.css";

export function SheetViewer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].sheets;
  const [selected, setSelected] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const sheet = sheets[selected] ?? sheets[0]!;

  // Patrón de pestañas: una sola parada de tabulación y flechas para moverse.
  const handleKeyDown = (event: KeyboardEvent) => {
    const last = sheets.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];
    if (target === undefined) return;

    event.preventDefault();
    setSelected(target);
    tabsRef.current?.querySelectorAll<HTMLElement>("[role=tab]")[target]?.focus();
  };

  return (
    <section id="planos" className={`${styles.viewer} section`} aria-labelledby="planos-titulo">
      <div className={styles.intro}>
        <h2 id="planos-titulo">{t.title}</h2>
        <p>{t.intro}</p>
      </div>

      <div
        ref={tabsRef}
        className={styles.tabs}
        role="tablist"
        aria-label={t.tablist}
        onKeyDown={handleKeyDown}
      >
        {sheets.map(({ id }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`pestana-${id}`}
            aria-controls="lamina"
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => setSelected(index)}
          >
            {t.names[id]}
          </button>
        ))}
      </div>

      <div id="lamina" role="tabpanel" aria-labelledby={`pestana-${sheet.id}`}>
        <MeasurableSheet
          key={sheet.id}
          t={t}
          locale={locale}
          image={sheet.image}
          name={t.names[sheet.id]}
        />
      </div>
    </section>
  );
}
