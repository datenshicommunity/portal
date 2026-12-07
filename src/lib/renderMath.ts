import katex from "katex";
import type { PortableTextBlock } from "@portabletext/react";

// Server only (called from getStaticProps): KaTeX turns formulas into HTML here, so the
// browser gets ready-made markup and never downloads KaTeX itself.
const INLINE_MATH = /\$([^$]+)\$/g;
const HAS_MATH = /\$[^$]+\$/;

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const tex = (source: string, displayMode: boolean) =>
  katex.renderToString(source, { displayMode, throwOnError: false });

// Text with $...$ formulas: formulas become KaTeX HTML, everything else is escaped.
function inlineToHtml(text: string) {
  let html = "";
  let last = 0;
  for (const match of text.matchAll(INLINE_MATH)) {
    html += escapeHtml(text.slice(last, match.index)) + tex(match[1], false);
    last = match.index + match[0].length;
  }
  return html + escapeHtml(text.slice(last));
}

type Row = { _key: string; cells?: string[]; cellsHtml?: string[] };

export function renderMath(body: PortableTextBlock[]): PortableTextBlock[] {
  return body.map((block) => {
    if (block._type === "math") {
      return { ...block, html: tex(String((block as { tex?: string }).tex ?? ""), true) };
    }
    if (block._type === "table") {
      const rows = ((block as { rows?: Row[] }).rows ?? []).map((row) =>
        row.cells?.some((cell) => HAS_MATH.test(cell))
          ? { ...row, cellsHtml: row.cells.map(inlineToHtml) }
          : row,
      );
      return { ...block, rows };
    }
    return block;
  });
}
