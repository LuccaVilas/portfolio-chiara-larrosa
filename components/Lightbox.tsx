"use client";

import Image, { type StaticImageData } from "next/image";
import { type CSSProperties, type KeyboardEvent, useEffect, useRef } from "react";

import type { Dictionary } from "@/content/dictionary";
import styles from "./Lightbox.module.css";

type Props = {
  t: Dictionary["lightbox"];
  items: { image: StaticImageData; alt: string; caption: string }[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

/** `<dialog>` nativo: resuelve el foco, la tecla Escape y el fondo inerte. */
export function Lightbox({ t, items, index, onChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;
  const item = isOpen ? items[index] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog?.open) dialog?.showModal();
  }, [isOpen]);

  const move = (step: number) => {
    if (index !== null) onChange((index + step + items.length) % items.length);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.lightbox}
      aria-label={item?.caption}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {item && (
        <>
          <Image
            key={item.caption}
            className={styles.image}
            src={item.image}
            alt={item.alt}
            placeholder="blur"
            loading="eager"
            style={{ "--ratio": item.image.width / item.image.height } as CSSProperties}
            quality={85}
            sizes="100vw"
          />
          <div className={styles.bar}>
            <p aria-live="polite">{item.caption}</p>
            <button type="button" onClick={() => move(-1)}>
              {t.previous}
            </button>
            <button type="button" onClick={() => move(1)}>
              {t.next}
            </button>
            <button type="button" onClick={() => dialogRef.current?.close()}>
              {t.close}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
