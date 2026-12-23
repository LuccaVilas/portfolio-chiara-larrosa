import type { Metadata } from "next";
import Link from "next/link";

import { RootDocument } from "@/components/RootDocument";
import { es } from "@/content/es";

export const metadata: Metadata = {
  title: "Página no encontrada | Chiara Larrosa",
  description: "La dirección no existe o cambió.",
};

export default function NotFound() {
  return (
    <RootDocument t={es}>
      <main id="contenido" className="section">
        <h1>Esta página no está en los planos</h1>
        <p className="lead" style={{ marginBlock: "1.5rem 2.5rem" }}>
          La dirección no existe o cambió.
        </p>
        <Link className="action" href="/">
          Volver al inicio
        </Link>
      </main>
    </RootDocument>
  );
}
