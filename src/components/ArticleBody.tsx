import type { ReactNode } from "react";

// Tiny, safe markdown subset: ## / ### headings, "- " bullets, **bold**, [text](https://url). No raw HTML is ever rendered.
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (m) return <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>;
    return part;
  });
}

export function ArticleBody({ body }: { body: string }) {
  const out: ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => { if (bullets.length) { out.push(<ul key={`u${out.length}`}>{bullets.map((b, i) => <li key={i}>{inline(b)}</li>)}</ul>); bullets = []; } };
  body.split("\n").forEach((raw, idx) => {
    const line = raw.trim();
    if (line.startsWith("- ")) { bullets.push(line.slice(2)); return; }
    flush();
    if (!line) return;
    if (line.startsWith("### ")) out.push(<h3 key={idx}>{inline(line.slice(4))}</h3>);
    else if (line.startsWith("## ")) out.push(<h2 key={idx}>{inline(line.slice(3))}</h2>);
    else out.push(<p key={idx}>{inline(line)}</p>);
  });
  flush();
  return <div className="prose-read">{out}</div>;
}
