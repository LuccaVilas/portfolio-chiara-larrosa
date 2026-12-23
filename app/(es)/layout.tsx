import type { ReactNode } from "react";

import { RootDocument } from "@/components/RootDocument";
import { es } from "@/content/es";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(es);

export default function SpanishLayout({ children }: { children: ReactNode }) {
  return <RootDocument t={es}>{children}</RootDocument>;
}
