/**
 * AEO helpers for blog posts.
 *
 * Reads the post body (Portable Text blocks and Markdown blocks) and finds:
 *  - question headings ("### What is Code Mode?") with the text that answers them
 *  - step-by-step sections (numbered headings or ordered lists under a "How to…" heading)
 * Also parses the bulk "FAQs (paste)" field from Sanity.
 *
 * Everything is derived from what the editor writes, so new content shows up
 * in the page's JSON-LD on the next revalidation without extra work.
 */

export type QA = { question: string; answer: string };
export type HowTo = { name: string; steps: Array<{ name: string; text: string }> };

type Node =
  | { kind: 'heading'; level: number; text: string }
  | { kind: 'text'; text: string }
  | { kind: 'li'; ordered: boolean; text: string };

/** Strip inline Markdown so JSON-LD gets plain text. */
export function plain(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function markdownToNodes(md: string): Node[] {
  const out: Node[] = [];
  let para: string[] = [];
  let inFence = false;
  const flush = () => {
    if (para.length) out.push({ kind: 'text', text: plain(para.join(' ')) });
    para = [];
  };
  for (const raw of md.split('\n')) {
    const line = raw.trimEnd();
    if (/^\s*(```|~~~)/.test(line)) {
      flush();
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^(#{1,6})\s+(.*)$/))) {
      flush();
      out.push({ kind: 'heading', level: m[1].length, text: plain(m[2]) });
    } else if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      flush();
      out.push({ kind: 'li', ordered: true, text: plain(m[1]) });
    } else if ((m = line.match(/^\s*[-*+]\s+(.*)$/))) {
      flush();
      out.push({ kind: 'li', ordered: false, text: plain(m[1]) });
    } else if (!line.trim() || /^\s*(\||>|---)/.test(line)) {
      flush();
      if (/^\s*>/.test(line)) para.push(line.replace(/^\s*>\s?/, ''));
    } else {
      para.push(line.trim());
    }
  }
  flush();
  return out;
}

function bodyToNodes(body: any[]): Node[] {
  const out: Node[] = [];
  for (const b of body || []) {
    if (b?._type === 'markdown' && typeof b.markdown === 'string') {
      out.push(...markdownToNodes(b.markdown));
    } else if (b?._type === 'block') {
      const text = plain((b.children || []).map((c: any) => c?.text || '').join(''));
      if (!text) continue;
      const h = /^h([1-6])$/.exec(b.style || '');
      if (h) out.push({ kind: 'heading', level: Number(h[1]), text });
      else if (b.listItem) out.push({ kind: 'li', ordered: b.listItem === 'number', text });
      else out.push({ kind: 'text', text });
    }
  }
  return out;
}

/** Text under a heading until the next heading of the same or higher level. */
function sectionText(nodes: Node[], i: number): string {
  const level = (nodes[i] as any).level;
  const parts: string[] = [];
  for (let j = i + 1; j < nodes.length; j++) {
    const n = nodes[j];
    if (n.kind === 'heading' && n.level <= level) break;
    if (n.kind === 'heading') parts.push(n.text + '.');
    else parts.push(n.text);
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

const STEP_RE = /^(?:step\s*)?(\d+)[.):]\s*(.+)$/i;

export function analyzeBody(body: any[]): { questions: QA[]; howTos: HowTo[] } {
  const nodes = bodyToNodes(body);
  const questions: QA[] = [];
  const howTos: HowTo[] = [];

  nodes.forEach((n, i) => {
    if (n.kind !== 'heading') return;

    // Question headings → FAQ entries
    if (/\?\s*$/.test(n.text)) {
      const answer = sectionText(nodes, i);
      if (answer) questions.push({ question: n.text, answer });
    }

    // Numbered sub-headings under this heading → HowTo steps
    const steps: HowTo['steps'] = [];
    for (let j = i + 1; j < nodes.length; j++) {
      const m = nodes[j];
      if (m.kind === 'heading' && m.level <= n.level) break;
      if (m.kind === 'heading' && m.level === n.level + 1) {
        const s = STEP_RE.exec(m.text);
        if (s) steps.push({ name: s[2].trim(), text: sectionText(nodes, j) || s[2].trim() });
      }
    }
    if (steps.length >= 2) {
      howTos.push({ name: n.text.replace(/\?\s*$/, ''), steps });
      return;
    }

    // "How to …" heading followed by an ordered list → HowTo steps
    if (/^how (to|do|can)\b/i.test(n.text)) {
      const items: string[] = [];
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        if (m.kind === 'heading') break;
        if (m.kind === 'li' && m.ordered) items.push(m.text);
      }
      if (items.length >= 2) {
        howTos.push({
          name: n.text.replace(/\?\s*$/, ''),
          steps: items.map((t) => ({ name: t.split(/[.:—–-]\s/)[0].slice(0, 110), text: t })),
        });
      }
    }
  });

  return { questions, howTos };
}

/**
 * Parse the bulk "FAQs (paste)" field. Accepts any of:
 *   Q: question            ### Question?          **Question?**
 *   A: answer              answer…                answer…
 * Blank lines are fine; answers can span several lines.
 */
export function parseFaqText(text?: string | null): QA[] {
  if (!text || !text.trim()) return [];
  const out: QA[] = [];
  let q: string | null = null;
  let a: string[] = [];
  const push = () => {
    if (q && a.join(' ').trim()) out.push({ question: plain(q), answer: a.join('\n').trim() });
    q = null;
    a = [];
  };
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^(?:q|question)\s*[:.)\-]\s*(.+)$/i)) || (m = line.match(/^#{1,6}\s+(.+)$/)) || (m = line.match(/^\*\*(.+\?)\*\*$/))) {
      push();
      q = m[1];
    } else if ((m = line.match(/^(?:a|answer)\s*[:.)\-]\s*(.*)$/i))) {
      if (m[1]) a.push(m[1]);
    } else if (!q && /\?$/.test(line) && line.length < 220) {
      q = line;
    } else if (q && /\?$/.test(line) && line.length < 220 && a.length > 0 && a[a.length - 1] === '') {
      push();
      q = line;
    } else if (q) {
      a.push(line);
    }
  }
  push();
  return out.map((f) => ({ question: f.question, answer: f.answer.replace(/\n{3,}/g, '\n\n').trim() }));
}

/** Merge FAQ lists, dropping repeated questions (first one wins). */
export function mergeFaqs(...lists: QA[][]): QA[] {
  const seen = new Set<string>();
  const out: QA[] = [];
  for (const list of lists)
    for (const f of list) {
      const k = f.question.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      if (!k || seen.has(k)) continue;
      seen.add(k);
      out.push(f);
    }
  return out;
}
