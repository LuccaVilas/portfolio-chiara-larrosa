"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useState } from "react";

import facade from "@/assets/renders/fachada.jpg";
import { dictionaries } from "@/content";
import type { Locale } from "@/content/dictionary";
import styles from "./FacadeCut.module.css";

/** Posición en la que termina la animación de entrada; coincide con el CSS. */
const INITIAL_CUT = 46;

type Props = { locale: Locale; children: ReactNode };

/**
 * Superpone el dibujo y el render de la fachada y los separa con un corte
 * móvil. El control es un `input range`: funciona con mouse, dedo y teclado.
 */
export function FacadeCut({ locale, children }: Props) {
  const t = dictionaries[locale].hero;
  const [cut, setCut] = useState<number | null>(null);
  const value = cut ?? INITIAL_CUT;

  return (
    <div
      className={styles.stage}
      data-moved={cut !== null}
      style={cut === null ? undefined : ({ "--cut": `${cut}%` } as CSSProperties)}
    >
      {children}
      <div className={styles.render}>
        <Image
          src={facade}
          alt={t.drawingAlt}
          fill
          preload
          quality={85}
          sizes="(max-width: 56rem) 130vw, 80vw"
        />
      </div>
      <input
        className={styles.range}
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={t.sliderLabel}
        aria-valuetext={t.sliderValue(value)}
        onChange={(event) => setCut(Number(event.target.value))}
      />
      <div className={styles.line} aria-hidden="true">
        <svg className={styles.mark} viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="23" />
          <path d="M19 17l-7 7 7 7M29 17l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
}
