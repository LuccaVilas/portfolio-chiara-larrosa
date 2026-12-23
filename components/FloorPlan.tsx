import Image from "next/image";
import { useState } from "react";

import type { Dictionary } from "@/content/dictionary";
import { floorPlans, type FloorId, rooms } from "@/content/house";
import { shortestTurn } from "@/lib/heading";
import styles from "./FloorPlan.module.css";

const floors: FloorId[] = ["ground", "upper"];
const { width, height } = floorPlans.ground;

type Props = { t: Dictionary["tour"]; active: number };

/** Planta con el punto de vista del render activo y accesos a los demás. */
export function FloorPlan({ t, active }: Props) {
  const room = rooms[active] ?? rooms[0]!;
  const [heading, setHeading] = useState(room.camera.heading);

  // El ángulo se acumula para que el cono gire siempre por el lado más corto.
  const nextHeading = shortestTurn(heading, room.camera.heading);
  if (nextHeading !== heading) setHeading(nextHeading);

  const position = `translate(${room.camera.x}px, ${room.camera.y}px) rotate(${heading}deg)`;

  return (
    <div className={styles.plan}>
      <ul className={styles.floors}>
        {floors.map((floor) => {
          const first = rooms.find((item) => item.floor === floor)!;
          return (
            <li key={floor}>
              <a href={`#${first.id}`} aria-current={floor === room.floor ? "true" : undefined}>
                {t.floors[floor]}
              </a>
            </li>
          );
        })}
      </ul>

      <div className={styles.frame}>
        <div className={styles.sheet} style={{ aspectRatio: `${width} / ${height}` }}>
          {floors.map((floor) => (
            <Image
              key={floor}
              className={styles.drawing}
              src={floorPlans[floor]}
              alt=""
              data-visible={floor === room.floor}
              sizes="(max-width: 56rem) 60vw, 34vw"
              quality={85}
            />
          ))}

          <svg className={styles.overlay} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
            <defs>
              <radialGradient id="vista" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="400">
                <stop offset="0" className={styles.viewStart} />
                <stop offset="1" className={styles.viewEnd} />
              </radialGradient>
              <clipPath id="ambiente">
                <polygon points={room.outline} />
              </clipPath>
            </defs>
            <polygon key={room.id} className={styles.outline} points={room.outline} />
            {/* La vista se recorta con las paredes del ambiente. */}
            <g clipPath="url(#ambiente)">
              <path
                className={styles.camera}
                style={{ transform: position }}
                d="M0 0L-257 -306A400 400 0 0 1 257 -306Z"
                fill="url(#vista)"
              />
            </g>
            <circle className={styles.camera} style={{ transform: position }} r="13" />
          </svg>

          <nav aria-label={t.planLabel}>
            {rooms.map((item, index) => (
              <a
                key={item.id}
                className={styles.point}
                href={`#${item.id}`}
                hidden={item.floor !== room.floor}
                aria-current={index === active ? "true" : undefined}
                aria-label={t.rooms[item.id].name}
                title={t.rooms[item.id].name}
                style={{
                  left: `${(item.camera.x / width) * 100}%`,
                  top: `${(item.camera.y / height) * 100}%`,
                }}
              />
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
