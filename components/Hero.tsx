import type { Dictionary } from "@/content/dictionary";
import { FacadeCut } from "./FacadeCut";
import { FacadeDrawing } from "./FacadeDrawing";
import styles from "./Hero.module.css";

export function Hero({ t }: { t: Dictionary }) {
  return (
    <section className={styles.hero} aria-labelledby="nombre">
      <div className={styles.copy}>
        <h1 id="nombre">
          Chiara <br />
          Larrosa
        </h1>
        <p className={styles.role}>{t.hero.role}</p>
        <p className={styles.intro}>{t.hero.intro}</p>
        <a className="action" href="#recorrido">
          {t.hero.cta}
        </a>
      </div>
      <FacadeCut locale={t.locale}>
        <FacadeDrawing />
      </FacadeCut>
    </section>
  );
}
