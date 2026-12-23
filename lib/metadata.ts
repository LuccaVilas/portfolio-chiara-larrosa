import type { Metadata } from "next";

import type { Dictionary } from "@/content/dictionary";
import { siteUrl } from "./site";

export function createMetadata({ locale, meta }: Dictionary): Metadata {
  const path = locale === "es" ? "/" : "/en";

  return {
    metadataBase: siteUrl,
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: path,
      title: meta.title,
      description: meta.description,
      locale: locale === "es" ? "es_AR" : "en_US",
      images: [{ url: "/portada.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
