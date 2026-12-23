import Image from "next/image";

import portrait from "@/assets/chiara-larrosa.jpg";
import type { Dictionary } from "@/content/dictionary";
import styles from "./Profile.module.css";

export function Profile({ t }: { t: Dictionary }) {
  const { profile } = t;

  return (
    <section id="perfil" className={`${styles.profile} section`} aria-labelledby="perfil-titulo">
      <div className={styles.heading}>
        <h2 id="perfil-titulo">{profile.title}</h2>
        <Image src={portrait} alt={profile.portraitAlt} width={132} height={132} />
      </div>
      <p className="lead">{profile.text}</p>

      <div className={styles.columns}>
        <History title={profile.experience} entries={profile.jobs} />
        <History title={profile.education} entries={profile.studies} />
        <div>
          <h3>{profile.tools}</h3>
          <dl>
            {profile.toolGroups.map(({ term, value }) => (
              <div key={term} className={styles.entry}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

type HistoryProps = { title: string; entries: Dictionary["profile"]["jobs"] };

function History({ title, entries }: HistoryProps) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {entries.map((entry) => (
          <li key={entry.title} className={styles.entry}>
            <p>{entry.title}</p>
            <p className={styles.quiet}>
              {entry.place}, {entry.period}
            </p>
            {entry.detail && <p className={styles.quiet}>{entry.detail}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
