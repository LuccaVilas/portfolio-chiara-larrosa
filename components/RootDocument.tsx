import type { ReactNode } from "react";

import type { Dictionary } from "@/content/dictionary";
import { fontVariables } from "@/lib/fonts";
import "@/app/globals.css";

type Props = { t: Dictionary; children: ReactNode };

/** Cada idioma tiene su propio documento, con el atributo `lang` correcto desde el servidor. */
export function RootDocument({ t, children }: Props) {
  return (
    <html lang={t.locale} className={fontVariables}>
      <body>
        <a className="skip-link" href="#contenido">
          {t.skipLink}
        </a>
        {children}
      </body>
    </html>
  );
}
