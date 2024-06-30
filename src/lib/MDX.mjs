import fs from "node:fs/promises";
import path from "node:path";
import { existsSync } from "node:fs";
import matter from "gray-matter";
import { fileURLToPath } from "node:url";
import convertHtmlToJsx from "./htmltojsx.mjs";
import chalk from "chalk";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PostsDir = path.resolve(__dirname, "../../posts");
const PagesDir = path.resolve(__dirname, "../pages/blog");
const FrontmatterDir = path.resolve(__dirname, "../lib/MDXfm.json");
const LayoutsDir = path.resolve(__dirname, "../components/layout/blog/layout.mdx");

const requiredFrontmatter = ["date", "title", "description", "image", "category", "author", "tag", "slug", "url"]; // slug & url are auto generated *DO NOT ADD MANUALLY*

const DatenshiURL = "https://datenshi.pw";

async function watchPosts() {
  try {
    const watcher = fs.watch(PostsDir, { recursive: true });
    for await (const event of watcher) if (event.eventType === "change") {
      const to = `${PagesDir}/${event.filename?.split("/")[1]}`.replace(".md", ".mdx");
      await checkDirectoryExist(PagesDir);
      console.log("⚙️ File changed: ", chalk.green(event.filename));
      await writeFile(`posts/${event.filename}`, to);
      await writeFrontmatter();
    }
  } catch (e) {
    console.error(e);
  }
}

async function watchLayout() {
  try {
    const watcher = fs.watch(LayoutsDir);
    for await (const event of watcher) {
      if (event.eventType === "change") {
        console.log("⚙️ Layout has been changed,", chalk.blue("Reloading..."));
        await writeAllFiles();
      }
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
  const data = convertHtmlToJsx(await fs.readFile(from, { encoding: "utf8" }));
  await fs.writeFile(to, (await convertFrontmatter(data, from)).result, { encoding: "utf-8", flag: "w+" });
}

async function writeAllFiles() {
  const files = await fs.readdir(`posts/`, { recursive: true });
  for (const file of files.filter((file) => path.extname(file) === ".md" || path.extname(file) === ".mdx")) {
    const to = `${PagesDir}/${file?.split("/")[1]}`.replace(".md", ".mdx");
    await checkDirectoryExist(PagesDir);
    await writeFile(`posts/${file}`, to);
  }
}

async function convertFrontmatter(input, path) {
  const layout = await fs.readFile(LayoutsDir, { encoding: "utf8" });
  const [top, bottom] = layout.split("{children}");

  const raw = matter(input);
  const frontmatter = {
    ...raw.data, slug: path.split("/")[2].replace(".md", ""), url: `${DatenshiURL}/blog/${path.replace(".md", "")}`
  };

  const missingFrontmatter = requiredFrontmatter.filter(prop => !frontmatter.hasOwnProperty(prop) || frontmatter[prop] === '' || frontmatter[prop] === null || frontmatter[prop] === undefined);

  try {
    if (missingFrontmatter.length > 0) {
      throw new Error(`❌ Missing or has empty values for the following required frontmatter: ${chalk.red.bold(missingFrontmatter.join(", "))} at (file://${PostsDir}${path.replace("posts","")})`);
    }
  } catch (e) {
    console.error(e);
  }

  const head = [];
  Object.keys(frontmatter).forEach((key, i) => {
    if (key === "date") {
      const date = new Date(raw.data[key]).toLocaleDateString(Intl.NumberFormat().resolvedOptions().locale, {
        year: "numeric", month: "long", day: "numeric"
      });
      head.push(`export const ${key} = "${date}";`);
    } else {
      head.push(`export const ${key} = "${frontmatter[key]}";`);
    }
  });

  const result = head.join("\n") + "\n" + top + raw.content + "\n" + bottom.trim();
  return { result, frontmatter };
}

async function writeFrontmatter() {
  const files = await fs.readdir(`posts/`, { recursive: true });
  const results = [];
  for (const file of files.filter((file) => path.extname(file) === ".md" || path.extname(file) === ".mdx")) {
    const data = await fs.readFile(`posts/${file}`, { encoding: "utf8" });
    results.push((await convertFrontmatter(data, `posts/${file}`)).frontmatter);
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

export default function init() {
  console.log("🔎 Watching Markdown from ", chalk.blue.bold(PostsDir));
  console.log("📝 Successfully write markdown to", chalk.green.bold(PagesDir), "\n📝 Successfully write frontmatter to", chalk.green.bold(FrontmatterDir));
  writeAllFiles();
  watchLayout();
  writeFrontmatter();
  watchPosts();
}

if (process.argv[2] === "build") {
  console.log(chalk.blue("🚚 Building Markdown..."));
  await deleteDir();
  await writeAllFiles();
  await writeFrontmatter();
  console.log("📝 Successfully write markdown to", chalk.green.bold(PagesDir), "\n📝 Successfully write frontmatter to", chalk.green.bold(FrontmatterDir));
  console.log(chalk.green("✅  Build success!"));
} else if (process.argv[2] === "clean") {
  console.log(chalk.red("🗑️ Cleaning Markdown..."));
  await deleteDir();
  console.log(chalk.green("✅  Cleaned!"));
} else {
  init();
}

process.on("SIGINT", async () => {
  await deleteDir();
  process.exit();
});
