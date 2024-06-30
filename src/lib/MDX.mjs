import fs from "node:fs/promises";
import path from "node:path";
import { existsSync } from "node:fs";
import matter from "gray-matter";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PagesDir = path.resolve(__dirname, "../pages/blog");
const FrontmatterDir = path.resolve(__dirname, "../lib/MDXfm.json");
const LayoutsDir = path.resolve(__dirname, "../components/layout/blog/layout.mdx");

async function watchPosts() {
  try {
    const watcher = fs.watch(`posts/`, { recursive: true });
    const results = [];
    for await (const event of watcher)
      if (event.eventType === "change") {
        const to = `${PagesDir}/${event.filename?.split("/")[1]}`.replace(".md", ".mdx");
        await checkDirectoryExist(PagesDir);
        console.log("File changed: ", event.filename);
        await writeFile(`posts/${event.filename}`, to);
        await readFrontmatter();
      }
  } catch (e) {
    console.error(e);
  }
}

async function checkDirectoryExist(dir) {
  if (existsSync(dir)) {
    return true;
  } else {
    await fs.mkdir(path.join(dir), { recursive: true });
  }
}

async function writeFile(from, to) {
  const data = await fs.readFile(from, { encoding: "utf8" });
  await fs.writeFile(to, await convertFrontmatter(data), { encoding: "utf-8", flag: "w+" });
}

async function convertFrontmatter(input) {
  const lines = input.split("\n");
  const result = [];
  let withinBorder = false;
  const layout = await fs.readFile(LayoutsDir, { encoding: "utf8" });
  const [top, bottom] = layout.split("{children}");


  lines.forEach(line => {
    if (line.trim() === "---") {
      withinBorder = !withinBorder;
    } else if (withinBorder) {
      const [key, ...valueParts] = line.split(":");
      let value = valueParts.join(":").trim();
      if (value.startsWith("\"") && value.endsWith("\"")) {
        value = value.slice(1, -1);
      }
      if (key && value) {
        if (key.trim() === "date") {
          const date = new Date(value).toLocaleDateString(
            Intl.NumberFormat().resolvedOptions().locale,
            {
              year: "numeric",
              month: "long",
              day: "numeric"
            }
          );
          result.push(`export const ${key.trim()} = "${date}";`);
        } else {
          result.push(`export const ${key.trim()} = "${value}";`);
        }
      }
    } else {
      result.push(line);
    }
  });

  const length = result.join("\n").split("export const").length - 1;

  result.splice(length, 0, top.replace(/@\//g, '../../'));
  result.push(bottom.trim());


  return result.join("\n").replace(/(\n\s*\n)+/g, "\n\n");
}

async function readFrontmatter() {
  const files = await fs.readdir(`posts/`, { recursive: true });
  const results = [];
  for (const file of files.filter((file) => path.extname(file) === ".md")) {
    const data = await fs.readFile(`posts/${file}`, { encoding: "utf8" });
    results.push({ ...matter(data).data, slug: `${file.split("/")[1].replace(".md", "")}` });
  }
  return await fs.writeFile(FrontmatterDir, JSON.stringify(results), { encoding: "utf8", flag: "w+" });
}

async function deleteDir() {
  const files = await fs.readdir(PagesDir, { recursive: true });
  for (const file of files.filter((file) => path.extname(file) === ".mdx")) {
    await fs.rm(`${PagesDir}/${file}`, { recursive: true, force: true });
  }
  // await fs.rm(FrontmatterDir, { recursive: true, force: true });
}

export default async function init() {
  console.log("🔎 Watching Markdown...");
  const files = await fs.readdir(`posts/`, { recursive: true });
  for (const file of files.filter((file) => path.extname(file) === ".md")) {
    const to = `${PagesDir}/${file?.split("/")[1]}`.replace(".md", ".mdx");
    await checkDirectoryExist(PagesDir);
    await writeFile(`posts/${file}`, to);
    await readFrontmatter();
  }
  return await watchPosts();
}

if (process.argv[2] === "build") {
  console.log("🚚 Building Markdown...");
  await deleteDir();
  const files = await fs.readdir(`posts/`, { recursive: true });
  for (const file of files.filter((file) => path.extname(file) === ".md")) {
    const to = `${PagesDir}/${file?.split("/")[1]}`.replace(".md", ".mdx");
    await checkDirectoryExist(PagesDir);
    await writeFile(`posts/${file}`, to);
  }
  await readFrontmatter();
  console.log("✅  Done!");
} else if (process.argv[2] === "clean") {
  console.log("🗑️ Cleaning Markdown...");
  await deleteDir();
  console.log("✅  Done!");
}

else {
  await init();
}
