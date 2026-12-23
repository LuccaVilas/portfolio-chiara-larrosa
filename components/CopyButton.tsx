"use client";

import { useEffect, useState } from "react";

type Props = { text: string; label: string; doneLabel: string };

export function CopyButton({ text, label, doneLabel }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Sin permiso para el portapapeles, el correo sigue visible y seleccionable.
    }
  };

  return (
    <button type="button" onClick={copy}>
      <span aria-live="polite">{copied ? doneLabel : label}</span>
    </button>
  );
}
