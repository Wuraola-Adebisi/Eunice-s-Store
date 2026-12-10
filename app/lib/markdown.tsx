import type { ReactNode } from "react";

/** The values the admin can drop into page text, for example {supportEmail}. */
export type Fill = Record<string, string>;

const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;

function fill(text: string, values: Fill) {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? values[key] : match));
}

/** Turns **bold** and [text](url) into elements. Unsafe addresses fall back to plain text. */
function inline(text: string, values: Fill): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]*)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(fill(text.slice(last, match.index), values));
    if (match[3] !== undefined) parts.push(<strong key={match.index}>{fill(match[3], values)}</strong>);
    else {
      const href = fill(match[2], values);
      const label = fill(match[1], values);
      if (!href || !SAFE_URL.test(href)) parts.push(label);
      else if (href.startsWith("/") || href.startsWith("#")) parts.push(<a key={match.index} href={href}>{label}</a>);
      else parts.push(<a key={match.index} href={href} rel="noopener noreferrer" target={href.startsWith("http") ? "_blank" : undefined}>{label}</a>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(fill(text.slice(last), values));
  return parts;
}

/** Renders page text. Only headings, paragraphs, lists, links, bold and a two column summary table are understood, and nothing is ever inserted as raw HTML. */
export function renderMarkdown(source: string, values: Fill): ReactNode[] {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/);
  const out: ReactNode[] = [];
  blocks.forEach((raw, i) => {
    const block = raw.trim();
    if (!block) return;
    const lines = block.split("\n");
    if (block.startsWith(":::glance")) {
      const rows = lines.slice(1).filter((line) => line.includes("|") && !line.startsWith(":::")).map((line) => line.split("|").map((cell) => cell.trim()));
      out.push(<div className="policy-glance" key={i}><dl>{rows.map(([term, ...rest], k) => <div key={k}><dt>{inline(term, values)}</dt><dd>{inline(rest.join(" | "), values)}</dd></div>)}</dl></div>);
    } else if (block.startsWith("## ")) {
      out.push(<h2 key={i}>{inline(block.slice(3), values)}</h2>);
    } else if (lines.every((line) => /^- /.test(line))) {
      out.push(<ul key={i}>{lines.map((line, k) => <li key={k}>{inline(line.slice(2), values)}</li>)}</ul>);
    } else if (lines.every((line) => /^\d+\. /.test(line))) {
      out.push(<ol key={i}>{lines.map((line, k) => <li key={k}>{inline(line.replace(/^\d+\. /, ""), values)}</li>)}</ol>);
    } else {
      out.push(<p key={i}>{inline(lines.join(" "), values)}</p>);
    }
  });
  return out;
}

export { fill as fillText };
