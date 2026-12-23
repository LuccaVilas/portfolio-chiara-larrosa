"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { dictionaries } from "@/content";
import type { Locale } from "@/content/dictionary";
import { rooms } from "@/content/house";
import { FloorPlan } from "./FloorPlan";
import { Lightbox } from "./Lightbox";
import styles from "./Tour.module.css";

export function Tour({ locale }: { locale: Locale }) {
  const dictionary = dictionaries[locale];
  const t = dictionary.tour;
  const [active, setActive] = useState(0);
  const [enlarged, setEnlarged] = useState<number | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  // El ambiente activo es el que cruza la franja central de la ventana.
  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(items.indexOf(current.target));
      },
      { rootMargin: "-55% 0px -44% 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const closeLightbox = useCallback(() => setEnlarged(null), []);
  const metres = new Intl.NumberFormat(locale === "es" ? "es-AR" : "en-US", {
    minimumFractionDigits: 2,
  });

  return (
    <section id="recorrido" className={styles.tour} aria-labelledby="recorrido-titulo">
      <div className={styles.aside}>
        <div className={styles.intro}>
          <h2 id="recorrido-titulo">{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <FloorPlan t={t} active={active} />
      </div>

      <ol ref={listRef} className={styles.rooms}>
        {rooms.map((room, index) => {
          const { name, text, alt } = t.rooms[room.id];
          return (
            <li key={room.id} id={room.id} className={styles.room}>
              <button
                type="button"
                className={styles.picture}
                aria-label={t.enlarge(name)}
                onClick={() => setEnlarged(index)}
              >
                <Image
                  src={room.image}
                  alt={alt}
                  placeholder="blur"
                  sizes="(max-width: 56rem) 100vw, 62vw"
                />
              </button>
              <div className={styles.caption}>
                <h3>{name}</h3>
                <p className={styles.size}>
                  {room.size.map((side) => metres.format(side)).join(" × ")} m
                </p>
                <p className={styles.text}>{text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <Lightbox
        t={dictionary.lightbox}
        items={rooms.map((room) => ({
          image: room.image,
          alt: t.rooms[room.id].alt,
          caption: t.rooms[room.id].name,
        }))}
        index={enlarged}
        onChange={setEnlarged}
        onClose={closeLightbox}
      />
    </section>
  );
}
