import type { Dictionary } from "@/content/dictionary";
import { contact } from "@/content/contact";
import { CopyButton } from "./CopyButton";
import styles from "./Contact.module.css";

export function Contact({ t }: { t: Dictionary }) {
  return (
    <footer id="contacto" className={styles.contact}>
      <h2>{t.contact.title}</h2>
      <address className={styles.address}>
        <div className={styles.email}>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <CopyButton text={contact.email} label={t.contact.copy} doneLabel={t.contact.copied} />
        </div>
        <ul className={styles.links}>
          <li>
            <a href={contact.phone.href}>
              {t.contact.phone} {contact.phone.label}
            </a>
          </li>
          <li>
            <a href={contact.linkedin.href} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={contact.cv} download>
              {t.contact.cv}
            </a>
          </li>
        </ul>
      </address>
    </footer>
  );
}
