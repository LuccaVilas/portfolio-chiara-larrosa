import type { CSSProperties } from "react";

import {
  details,
  FACADE_VIEWBOX,
  fence,
  outlines,
  stone,
  surroundings,
} from "@/lib/facade-drawing";
import styles from "./FacadeCut.module.css";

const order = (index: number) => ({ "--order": index }) as CSSProperties;

/** SVG estático: se resuelve en el servidor y se anima solo con CSS. */
export function FacadeDrawing() {
  return (
    <svg
      className={styles.drawing}
      viewBox={`0 0 ${FACADE_VIEWBOX.width} ${FACADE_VIEWBOX.height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g className={styles.surroundings}>
        {surroundings.map((d, index) => (
          <path key={d} d={d} pathLength={1} style={order(index)} />
        ))}
      </g>
      <path className={styles.stone} d={stone} />
      <path className={styles.fence} d={fence} />
      <g className={styles.details}>
        {details.map((d, index) => (
          <path key={d} d={d} pathLength={1} style={order(index)} />
        ))}
      </g>
      <g className={styles.outlines}>
        {outlines.map((d, index) => (
          <path key={d} d={d} pathLength={1} style={order(index)} />
        ))}
      </g>
    </svg>
  );
}
