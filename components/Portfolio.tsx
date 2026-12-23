import type { Dictionary } from "@/content/dictionary";
import { contact } from "@/content/contact";
import { siteUrl } from "@/lib/site";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { Profile } from "./Profile";
import { Project } from "./Project";
import { SheetViewer } from "./SheetViewer";
import { SiteHeader } from "./SiteHeader";
import { Tour } from "./Tour";

export function Portfolio({ t }: { t: Dictionary }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Chiara Larrosa",
    jobTitle: t.locale === "es" ? "Arquitecta" : "Architect",
    url: siteUrl.href,
    email: `mailto:${contact.email}`,
    sameAs: [contact.linkedin.href],
    address: { "@type": "PostalAddress", addressRegion: "Buenos Aires", addressCountry: "AR" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Un "<" dentro de los datos podría cerrar la etiqueta script.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <SiteHeader t={t} />
      <main id="contenido">
        <Hero t={t} />
        <Project t={t} />
        <Tour locale={t.locale} />
        <SheetViewer locale={t.locale} />
        <Profile t={t} />
      </main>
      <Contact t={t} />
    </>
  );
}
