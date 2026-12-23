import type { Dictionary } from "@/content/dictionary";
import styles from "./Project.module.css";

export function Project({ t }: { t: Dictionary }) {
  return (
    <section id="proyecto" className={`${styles.project} section`} aria-labelledby="proyecto-titulo">
      <h2 id="proyecto-titulo">{t.project.title}</h2>
      <div className={styles.body}>
        <p className="lead">{t.project.summary}</p>
        <p className={styles.facade}>{t.project.facade}</p>
      </div>
      <dl className={styles.facts}>
        {t.project.facts.map(({ term, value }) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
