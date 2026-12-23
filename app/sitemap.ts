import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    es: new URL("/", siteUrl).href,
    en: new URL("/en", siteUrl).href,
  };

  return [
    { url: languages.es, alternates: { languages } },
    { url: languages.en, alternates: { languages } },
  ];
}
