import type { ReactNode } from "react";

/**
 * An FAQ answer written as plain text: each line is a paragraph, and lines starting with "- " become a bullet list.
 * `after` (for example a "Read more" link) goes at the end of the last paragraph.
 */
export default function FaqAnswer({ text, after, className = "faq-answer" }: { text: string; after?: ReactNode; className?: string }) {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const blocks: ({ kind: "p"; text: string } | { kind: "ul"; items: string[] })[] = [];
  for (const line of lines) {
    if (line.startsWith("- ")) {
      const last = blocks[blocks.length - 1];
      if (last?.kind === "ul") last.items.push(line.slice(2));
      else blocks.push({ kind: "ul", items: [line.slice(2)] });
    } else blocks.push({ kind: "p", text: line });
  }
  const lastP = blocks.map((b) => b.kind).lastIndexOf("p");
  return (
    <div className={className}>
      {blocks.map((block, i) => block.kind === "ul"
        ? <ul key={i}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
        : <p key={i}>{block.text}{i === lastP && after}</p>)}
      {lastP === -1 && after && <p>{after}</p>}
    </div>
  );
}
