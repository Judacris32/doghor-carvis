import { Fragment, type ReactNode } from "react";

/** Splits "Every style tells *a story*" into plain and accent parts. */
export function parseAccent(text: string): { text: string; accent: boolean }[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("*") && part.endsWith("*")
        ? { text: part.slice(1, -1), accent: true }
        : { text: part, accent: false },
    );
}

export function renderAccent(text: string, accentClass: string): ReactNode {
  return parseAccent(text).map((p, i) =>
    p.accent ? (
      <em key={i} className={accentClass}>
        {p.text}
      </em>
    ) : (
      <Fragment key={i}>{p.text}</Fragment>
    ),
  );
}
