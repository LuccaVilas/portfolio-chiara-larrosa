import type { Dictionary } from "@/content/dictionary";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ t }: { t: Dictionary }) {
  const other = t.locale === "es" ? { lang: "en", href: "/en" } : { lang: "es", href: "/" };

  return (
    <header className={styles.header}>
      <nav aria-label={t.nav.label}>
        <ul className={styles.links}>
          <li>
            <a href="#proyecto">{t.nav.project}</a>
          </li>
          <li>
            <a href="#planos">{t.nav.drawings}</a>
          </li>
          <li>
            <a href="#perfil">{t.nav.profile}</a>
          </li>
          <li>
            <a href="#contacto">{t.nav.contact}</a>
          </li>
        </ul>
      </nav>
      {/* Cambiar de idioma carga otro documento, por eso es un enlace común. */}
      <a className={styles.language} href={other.href} hrefLang={other.lang} lang={other.lang}>
        {t.nav.switchLanguage}
      </a>
    </header>
  );
}
