// Renders a 1200x630 post cover and points the post's `image` field at it.
//
//   npm run cover -- posts/osu/2026-01-01-my-post.md
//
// Needs an installed Chrome, Edge or Chromium (or set CHROME_PATH). The Datenshi
// logo is fetched from GitHub, so it also needs a network connection.
import { execFile } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import matter from "gray-matter";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const font = path.join(root, "node_modules/@fontsource-variable/exo/files/exo-latin-wght-normal.woff2");
const logo = "https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png";

// label: [accent, background start]
const themes = {
  "PP SYSTEM": ["#E992F4", "#3b0a55"],
  EVENTS: ["#F6C944", "#3d1d4a"],
  ANNOUNCEMENT: ["#8CB4FF", "#1d1850"],
  UPDATE: ["#6EE7B7", "#0f3a36"],
  RAGNAROK: ["#FF9A8B", "#46121f"],
};

function pickLabel(tags, folder) {
  if (tags.includes("ragnarok")) return "RAGNAROK";
  if (tags.includes("pp")) return "PP SYSTEM";
  if (tags.includes("events") || tags.includes("event") || folder === "events") return "EVENTS";
  if (tags.some((tag) => ["web", "feature", "bot", "beatmap", "development"].includes(tag))) return "UPDATE";
  return "ANNOUNCEMENT";
}

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function template({ title, label, date }) {
  const [accent, start] = themes[label];
  const size = title.length <= 34 ? 76 : 62;
  const rings = [
    [1050, 150, 190, 22, 0.16],
    [1050, 150, 120, 3, 0.35],
    [930, 500, 95, 14, 0.14],
    [930, 500, 52, 3, 0.28],
    [1150, 420, 40, 8, 0.22],
  ]
    .map(([x, y, r, w, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${accent}" stroke-width="${w}" opacity="${o}"/>`)
    .join("");

  return `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Exo;src:url(${pathToFileURL(font)});font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Exo;color:#FEF0FF;background:linear-gradient(125deg,${start} 0%,#18191A 78%)}
svg{position:absolute;top:0;left:0}
.wrap{position:absolute;top:0;left:0;width:1200px;height:630px;padding:56px 72px 40px;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px;font-size:32px;font-weight:800;letter-spacing:1px}
.brand img{width:64px;height:64px}
.label{color:${accent};font-size:24px;font-weight:800;letter-spacing:4px;margin-bottom:18px}
h1{font-size:${size}px;line-height:1.12;font-weight:800;max-width:880px;text-wrap:balance}
.foot{display:flex;justify-content:space-between;font-size:24px;color:#FEF0FFA0;border-top:2px solid #ffffff1f;padding-top:22px}
</style><svg width="1200" height="630">${rings}</svg><div class="wrap">
<div class="brand"><img src="${logo}">DATENSHI</div>
<div><div class="label">${label}</div><h1>${escapeHtml(title)}</h1></div>
<div class="foot"><span>${date}</span><span>datenshi.pw</span></div></div>`;
}

function findBrowser() {
  const { CHROME_PATH, PROGRAMFILES, LOCALAPPDATA } = process.env;
  const programFiles = [PROGRAMFILES, process.env["PROGRAMFILES(X86)"], LOCALAPPDATA].filter(Boolean);
  const browser = [
    CHROME_PATH,
    ...programFiles.flatMap((dir) => [
      `${dir}/Google/Chrome/Application/chrome.exe`,
      `${dir}/Microsoft/Edge/Application/msedge.exe`,
    ]),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
  ].find((candidate) => candidate && existsSync(candidate));
  if (!browser) throw new Error("No Chrome, Edge or Chromium found. Set CHROME_PATH to one.");
  return browser;
}

async function screenshot(html, workDir) {
  const page = path.join(workDir, "cover.html");
  const shot = path.join(workDir, "cover.png");
  await fs.writeFile(page, html);
  await fs.rm(shot, { force: true });
  await promisify(execFile)(
    findBrowser(),
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--force-device-scale-factor=1",
      "--allow-file-access-from-files",
      `--user-data-dir=${path.join(workDir, "profile")}`,
      // Taller than the cover: headless windows lose some height, so crop afterwards.
      "--window-size=1200,760",
      "--virtual-time-budget=8000",
      `--screenshot=${shot}`,
      pathToFileURL(page).href,
    ],
    { timeout: 90000 },
  );
  // On Windows the launcher can return before the file is written.
  for (let i = 0; i < 60 && !(existsSync(shot) && readFileSync(shot).length > 1000); i++)
    await new Promise((resolve) => setTimeout(resolve, 500));
  await new Promise((resolve) => setTimeout(resolve, 500));
  return fs.readFile(shot);
}

async function makeCover(file) {
  const raw = await fs.readFile(file, "utf8");
  const { data } = matter(raw);
  if (!data.title || !data.date || !data.tag) throw new Error(`${file}: needs title, date and tag`);
  if (!/^image:.*$/m.test(raw)) throw new Error(`${file}: add an "image:" line to the frontmatter`);

  const slug = path.basename(file, ".md");
  const tags = String(data.tag).split(",").map((tag) => tag.trim().toLowerCase());
  const date = new Date(data.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  const html = template({ title: String(data.title), label: pickLabel(tags, path.basename(path.dirname(path.resolve(file)))), date });

  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), "cover-"));
  try {
    const png = await screenshot(html, workDir);
    await fs.mkdir(path.join(root, "public/covers"), { recursive: true });
    await sharp(png)
      .extract({ left: 0, top: 0, width: 1200, height: 630 })
      .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" })
      .toFile(path.join(root, "public/covers", `${slug}.jpg`));
  } finally {
    // The browser may still hold its profile for a moment; leftovers in tmp are harmless.
    await fs.rm(workDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }).catch(() => {});
  }

  await fs.writeFile(file, raw.replace(/^image:[^\r\n]*/m, `image: /covers/${slug}.jpg`));
  console.log(`public/covers/${slug}.jpg`);
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Usage: npm run cover -- posts/<folder>/<post>.md [more posts]");
  process.exit(1);
}
for (const file of files) await makeCover(file);
