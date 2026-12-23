import type { ReactNode } from "react";

import { RootDocument } from "@/components/RootDocument";
import { en } from "@/content/en";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(en);

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument t={en}>{children}</RootDocument>;
}
