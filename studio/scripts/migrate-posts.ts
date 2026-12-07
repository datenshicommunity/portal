// One-time migration: converts the portal's old markdown posts into Sanity documents
// (migration/posts.ndjson). The markdown was removed from the repo once Sanity took over, so
// point PORTAL_DIR at a checkout that still has posts/ and public/covers/ (e.g. commit e2cea95).
// Run: PORTAL_DIR=/path/to/old/portal npm run migrate:posts   (add --skip-image-check offline)
// Then: npm run import:posts            (uploads the images and writes the documents)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { marked } from "marked";
import { JSDOM } from "jsdom";
import { Schema } from "@sanity/schema";
import { builtinTypes } from "@sanity/schema/_internal";
import { htmlToBlocks } from "@portabletext/block-tools";
import { schemaTypes } from "../schemaTypes/index.ts";

type Block = Record<string, any>;

const here = path.dirname(fileURLToPath(import.meta.url));
const portalDir = process.env.PORTAL_DIR
  ? path.resolve(process.env.PORTAL_DIR)
  : path.resolve(here, "../..");
const postsDir = path.join(portalDir, "posts");
const outFile = path.resolve(here, "../migration/posts.ndjson");
const SITE = "https://datenshi.pw";
const checkImages = !process.argv.includes("--skip-image-check");

// The Studio gets `table` and `tableRow` from @sanity/table; the converter only needs their shape.
const schema = Schema.compile({
  name: "datenshi",
  types: [
    ...builtinTypes,
    ...schemaTypes,
    {
      name: "table",
      type: "object",
      fields: [{ name: "rows", type: "array", of: [{ type: "tableRow" }] }],
    },
    {
      name: "tableRow",
      type: "object",
      fields: [{ name: "cells", type: "array", of: [{ type: "string" }] }],
    },
  ],
});
const blockContentType = schema.get("blockContent");

const ALLOWED_STYLES = new Set(["normal", "h2", "h3", "h4", "blockquote"]);
const ALLOWED_MARKS = new Set(["strong", "em", "code", "strike-through"]);
const ALLOWED_BLOCKS = new Set(["block", "image", "embed", "table", "math"]);

// Same heuristic the portal used: more common Indonesian words than English ones means Indonesian.
const LangWords = {
  id: /\b(yang|dan|untuk|kami|dengan|akan|ini|sudah|bisa|tidak|di|ke|dari|kamu|kembali|sekarang|setelah|baru)\b/g,
  en: /\b(the|and|for|with|will|this|you|our|is|are|to|of|in)\b/g,
};
function detectLang(title: string, description: string, content: string) {
  const text = `${title} ${description} ${content}`.toLowerCase();
  const count = (re: RegExp) => (text.match(re) || []).length;
  return count(LangWords.id) > count(LangWords.en) ? "id" : "en";
}

// Unknown "tags" such as `!stats <playername>` are text, not HTML.
const HTML_TAGS = new Set(
  "a abbr b blockquote br center code del div em h1 h2 h3 h4 h5 h6 hr i iframe img li ol p pre s small span strong sub sup table tbody td th thead tr u ul".split(
    " ",
  ),
);
// Inline code (odd entries after the split) already shows `<` literally, so it is left alone.
function escapeUnknownTags(markdown: string) {
  return markdown
    .split(/(`+[^`]*`+)/)
    .map((part, i) =>
      i % 2
        ? part
        : part.replace(/<(\/?)([a-zA-Z][\w-]*)(?!:)/g, (match, slash, name) =>
            HTML_TAGS.has(name.toLowerCase()) ? match : `&lt;${slash}${name}`,
          ),
    )
    .join("");
}

const absoluteUrl = (src: string) => (src.startsWith("/") ? `${SITE}${src}` : src);

function assetRef(src: string) {
  if (src.startsWith("/")) {
    const file = path.join(portalDir, "public", src);
    if (!fs.existsSync(file)) throw new Error(`missing local image ${file}`);
    return `image@file://${file}`;
  }
  return `image@${src}`;
}

const isElement = (node: Node): node is Element => node.nodeType === 1;

// Images and iframes become blocks of their own, placed after the paragraph that held them.
function hoistMedia(html: string) {
  const doc = new JSDOM(`<body>${html}</body>`).window.document;
  for (const p of [...doc.querySelectorAll("p")]) {
    const media = [...p.querySelectorAll("img, iframe")];
    if (media.length === 0) continue;
    let anchor: Element = p;
    for (const el of media) {
      anchor.after(el);
      anchor = el;
    }
    if (!p.textContent?.trim()) p.remove();
  }
  return doc.body.innerHTML;
}

// `$...$` LaTeX (rendered with KaTeX by the old site) is swapped for tokens before Markdown
// runs, so backslashes and underscores reach Sanity exactly as written.
const MATH_TOKEN = /@@MATH(\d+)@@/g;
function protectMath(markdown: string) {
  const tex: string[] = [];
  const text = markdown.replace(
    /(?<!\$)\$(?!\$)([^$]+?)\$/g,
    (_, inner: string) => `@@MATH${tex.push(inner.trim()) - 1}@@`,
  );
  return { text, tex };
}
const restoreMath = (value: string, tex: string[]) =>
  value.replace(MATH_TOKEN, (_, i) => `$${tex[Number(i)]}$`);

function convertBody(markdown: string, keyPrefix: string) {
  let n = 0;
  const key = () => `${keyPrefix}${(n++).toString(36)}`;
  const { text, tex } = protectMath(markdown);
  // A paragraph that is only a formula becomes a math block; formulas inside text stay as $...$.
  const html = hoistMedia(
    marked.parse(escapeUnknownTags(text), { gfm: true, async: false }) as string,
  ).replace(/<p>\s*@@MATH(\d+)@@\s*<\/p>/g, '<div data-math="$1"></div>');

  const blocks = htmlToBlocks(html, blockContentType, {
    parseHtml: (input) => new JSDOM(input).window.document,
    keyGenerator: key,
    unstable_whitespaceOnPasteMode: "normalize",
    rules: [
      {
        deserialize(el, _next, block) {
          if (!isElement(el) || el.tagName.toLowerCase() !== "img") return undefined;
          const src = el.getAttribute("src");
          if (!src) return undefined;
          return block({
            _type: "image",
            _sanityAsset: assetRef(src),
            alt: el.getAttribute("alt") || undefined,
          });
        },
      },
      {
        deserialize(el, _next, block) {
          if (!isElement(el) || el.tagName.toLowerCase() !== "iframe") return undefined;
          return block({
            _type: "embed",
            url: absoluteUrl(el.getAttribute("src") ?? ""),
            title: el.getAttribute("title") || undefined,
          });
        },
      },
      {
        deserialize(el, _next, block) {
          if (!isElement(el) || !el.hasAttribute("data-math")) return undefined;
          return block({ _type: "math", tex: tex[Number(el.getAttribute("data-math"))] });
        },
      },
      {
        deserialize(el, _next, block) {
          if (!isElement(el) || el.tagName.toLowerCase() !== "table") return undefined;
          const rows = [...el.querySelectorAll("tr")].map((tr) => ({
            _type: "tableRow",
            _key: key(),
            cells: [...tr.querySelectorAll("th, td")].map((cell) =>
              (cell.textContent ?? "").trim(),
            ),
          }));
          return block({ _type: "table", rows });
        },
      },
    ],
  }) as Block[];

  for (const b of blocks) {
    if (b._type === "block")
      for (const child of b.children) if (child.text) child.text = restoreMath(child.text, tex);
    if (b._type === "table")
      for (const row of b.rows) row.cells = row.cells.map((cell: string) => restoreMath(cell, tex));
  }
  return blocks;
}

function plainText(blocks: Block[]) {
  return blocks
    .map((b) =>
      b._type === "block"
        ? b.children.map((c: Block) => c.text ?? "").join("")
        : b._type === "table"
          ? b.rows.map((r: Block) => r.cells.join(" ")).join(" ")
          : b._type === "math"
            ? b.tex
            : "",
    )
    .join(" ");
}

function sourceText(markdown: string) {
  const { text, tex } = protectMath(markdown);
  const html = marked.parse(escapeUnknownTags(text), { gfm: true, async: false }) as string;
  const plain = new JSDOM(`<body>${html}</body>`).window.document.body.textContent ?? "";
  return plain.replace(MATH_TOKEN, (_, i) => tex[Number(i)]);
}

const squash = (s: string) => s.replace(/\s+/g, "");

function checkBlocks(blocks: Block[]) {
  const problems: string[] = [];
  for (const b of blocks) {
    if (!ALLOWED_BLOCKS.has(b._type)) problems.push(`block type ${b._type}`);
    if (b._type === "block") {
      if (!ALLOWED_STYLES.has(b.style)) problems.push(`style ${b.style}`);
      const linkKeys = new Set(
        (b.markDefs ?? []).filter((m: Block) => m._type === "link").map((m: Block) => m._key),
      );
      for (const child of b.children) {
        if (child._type !== "span") problems.push(`inline ${child._type}`);
        for (const mark of child.marks ?? []) {
          if (!ALLOWED_MARKS.has(mark) && !linkKeys.has(mark)) problems.push(`mark ${mark}`);
        }
      }
    }
    if (b._type === "embed" && !/^https:\/\//.test(b.url)) problems.push(`embed url ${b.url}`);
  }
  return problems;
}

async function urlStatus(url: string) {
  try {
    const res = await fetch(url, { method: "HEAD", redirect: "follow" });
    return res.status;
  } catch (error) {
    return String(error);
  }
}

const files = fs
  .readdirSync(postsDir, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".md"))
  .sort();

const docs: Block[] = [];
const report: string[] = [];
const remoteImages = new Set<string>();
let failed = false;

for (const file of files) {
  const slug = path.basename(file, ".md");
  const raw = matter(fs.readFileSync(path.join(postsDir, file), "utf8"));
  const fm = raw.data;
  for (const field of ["date", "title", "description", "image", "author", "tag"]) {
    if (!fm[field]) {
      report.push(`FAIL ${slug}: missing ${field}`);
      failed = true;
    }
  }

  const body = convertBody(raw.content, `${slug.slice(0, 8)}`);
  const problems = checkBlocks(body);
  const kept = squash(plainText(body)).length;
  const source = squash(sourceText(raw.content)).length;
  const ratio = source ? kept / source : 1;
  if (ratio < 0.97 || ratio > 1.03) problems.push(`text kept ${(ratio * 100).toFixed(1)}%`);
  if (body.length === 0) problems.push("empty body");

  const count = (type: string) => body.filter((b) => b._type === type).length;
  report.push(
    `${problems.length ? "WARN" : "ok  "} ${slug}  blocks=${body.length} img=${count("image")} embed=${count("embed")} table=${count("table")}${problems.length ? `  ${problems.join("; ")}` : ""}`,
  );

  for (const b of [{ _sanityAsset: assetRef(String(fm.image)) }, ...body]) {
    const ref: string | undefined = b._sanityAsset;
    if (ref?.startsWith("image@http")) remoteImages.add(ref.slice("image@".length));
  }

  docs.push({
    _id: `post-${slug}`,
    _type: "post",
    title: String(fm.title),
    slug: { _type: "slug", current: slug },
    publishedAt: new Date(fm.date).toISOString(),
    description: String(fm.description),
    cover: { _type: "image", _sanityAsset: assetRef(String(fm.image)), alt: String(fm.title) },
    author: String(fm.author),
    tags: String(fm.tag)
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    language: fm.lang || detectLang(String(fm.title), String(fm.description), raw.content),
    body,
  });
}

if (checkImages) {
  const results = await Promise.all(
    [...remoteImages].map(async (url) => [url, await urlStatus(url)] as const),
  );
  for (const [url, status] of results) {
    if (status !== 200) {
      report.push(`FAIL image ${status}: ${url}`);
      failed = true;
    }
  }
  report.push(`checked ${results.length} remote images`);
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, docs.map((doc) => JSON.stringify(doc)).join("\n") + "\n");
console.log(report.join("\n"));
console.log(`\n${docs.length} posts -> ${path.relative(process.cwd(), outFile)}`);
if (failed) process.exitCode = 1;
