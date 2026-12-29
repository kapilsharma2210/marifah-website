import { Fragment } from "react";

/** Plain text with [label](/path) links. `newTab` is used in articles, so readers keep their place. */
export function RichText({ text, newTab }: { text: string; newTab?: boolean }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <Fragment key={i}>{p}</Fragment>;
        const external = /^https?:/.test(m[2]);
        return (
          <a
            key={i}
            href={m[2]}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : newTab ? { target: "_blank", rel: "noopener" } : {})}
            className="font-medium text-primary underline decoration-gold/50 underline-offset-4 hover:decoration-gold"
          >
            {m[1]}
          </a>
        );
      })}
    </>
  );
}

/** The same text without the link markup, for structured data. */
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
