import Image, { type StaticImageData } from "next/image";
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useRef, useState } from "react";

import type { Dictionary, Locale } from "@/content/dictionary";
import { clampToSheet, distanceInMetres, type Point, snapToAxis } from "@/lib/measure";
import styles from "./MeasurableSheet.module.css";

type Props = {
  t: Dictionary["sheets"];
  locale: Locale;
  image: StaticImageData;
  name: string;
};

/** Paso del cursor con el teclado, en píxeles de la lámina (unos 7 cm). */
const KEYBOARD_STEP = 5;

const arrows: Record<string, Point> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

export function MeasurableSheet({ t, locale, image, name }: Props) {
  const { width, height } = image;
  const sheetRef = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [cursor, setCursor] = useState<Point | null>(null);
  const [start, setStart] = useState<Point | null>(null);
  const [end, setEnd] = useState<Point | null>(null);

  const isMeasuring = start !== null && end === null;
  const target = end ?? (start && cursor ? snapToAxis(start, cursor) : null);
  const crosshair = isMeasuring ? target : cursor;

  const format = new Intl.NumberFormat(locale === "es" ? "es-AR" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const reading = start && target ? `${format.format(distanceInMetres(start, target))} m` : null;
  const hint = end ? t.hintRestart : start ? t.hintEnd : t.hintStart;

  const mark = (point: Point) => {
    if (isMeasuring) {
      setEnd(snapToAxis(start, point));
    } else {
      setStart(point);
      setEnd(null);
    }
  };

  const clear = () => {
    setStart(null);
    setEnd(null);
  };

  const pointFromEvent = (event: { clientX: number; clientY: number }): Point => {
    const box = sheetRef.current!.getBoundingClientRect();
    return clampToSheet(
      {
        x: ((event.clientX - box.left) / box.width) * width,
        y: ((event.clientY - box.top) / box.height) * height,
      },
      width,
      height,
    );
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "touch") setCursor(pointFromEvent(event));
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    const direction = arrows[event.key];
    const current = cursor ?? { x: width / 2, y: height / 2 };

    if (direction) {
      const step = event.shiftKey ? KEYBOARD_STEP * 8 : KEYBOARD_STEP;
      const next = { x: current.x + direction.x * step, y: current.y + direction.y * step };
      setCursor(clampToSheet(next, width, height));
    } else if (event.key === "Enter" || event.key === " ") {
      mark(current);
    } else if (event.key === "Escape") {
      clear();
    } else {
      return;
    }
    event.preventDefault();
  };

  return (
    <div className={styles.viewer}>
      <div className={styles.scroller}>
        <div
          ref={sheetRef}
          className={styles.sheet}
          role="application"
          aria-label={`${name}. ${t.stage}`}
          tabIndex={0}
          data-zoomed={zoomed}
          style={{ "--ratio": width / height, aspectRatio: `${width} / ${height}` } as CSSProperties}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setCursor(null)}
          onClick={(event) => mark(pointFromEvent(event))}
          onKeyDown={handleKeyDown}
        >
          <Image src={image} alt="" quality={85} sizes={zoomed ? "200vw" : "100vw"} draggable={false} />
          <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
            {crosshair && (
              <path
                className={styles.crosshair}
                d={`M0 ${crosshair.y}H${width}M${crosshair.x} 0V${height}`}
              />
            )}
            {start && <Dimension start={start} end={target} label={reading} sheetWidth={width} scale={zoomed ? 0.5 : 1} />}
          </svg>
        </div>
      </div>

      <div className={styles.bar}>
        <p className={styles.reading}>
          <output aria-live="polite">{end ? reading : ""}</output>
          <span>{hint}</span>
        </p>
        {start && (
          <button type="button" onClick={clear}>
            {t.clear}
          </button>
        )}
        <button type="button" onClick={() => setZoomed((value) => !value)}>
          {zoomed ? t.zoomOut : t.zoomIn}
        </button>
      </div>
    </div>
  );
}

type DimensionProps = {
  start: Point;
  end: Point | null;
  label: string | null;
  sheetWidth: number;
  /** Compensa el acercamiento para que la etiqueta no crezca con la lámina. */
  scale: number;
};

/** Cota con remates a 45°, como en los planos. */
function Dimension({ start, end, label, sheetWidth, scale }: DimensionProps) {
  if (!end) return <circle className={styles.dot} cx={start.x} cy={start.y} r="5" />;

  const tick = ({ x, y }: Point) => `M${x - 8} ${y + 8}L${x + 8} ${y - 8}`;
  const middle = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
  // La etiqueta no se sale de la lámina aunque la cota esté contra un borde.
  const labelX = Math.min(Math.max(middle.x, 50), sheetWidth - 50);

  return (
    <g className={styles.dimension}>
      <path d={`M${start.x} ${start.y}L${end.x} ${end.y}${tick(start)}${tick(end)}`} />
      <g transform={`translate(${labelX} ${middle.y}) scale(${scale})`}>
        <rect x="-46" y="-17" width="92" height="34" />
        <text>{label}</text>
      </g>
    </g>
  );
}
