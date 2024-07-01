import fs from "node:fs/promises";
import nodepath from "node:path";
import { existsSync } from "node:fs";
import matter from "gray-matter";
import { fileURLToPath } from "node:url";
import convertHtmlToJsx from "./htmltojsx.mjs";
import chalk from "chalk";
import RSS from "rss";

const __filename = fileURLToPath(import.meta.url);
const __dirname = nodepath.dirname(__filename);
const PostsDir = nodepath.resolve(__dirname, "../../posts");
const PagesDir = nodepath.resolve(__dirname, "../pages/blog");
const FrontmatterDir = nodepath.resolve(__dirname, "../lib/MDXfm.json");
const LayoutsDir = nodepath.resolve(__dirname, "../components/layout/blog/layout.mdx");
const FeedDir = nodepath.resolve(__dirname, "../../public/feed.xml");


const requiredFrontmatter = ["date", "title", "description", "image", "category", "author", "tag", "slug", "url"]; // slug & url are auto generated *DO NOT ADD MANUALLY*

const DatenshiURL = "https://datenshi.pw";

async function watchPosts() {
  try {
    const watcher = fs.watch(PostsDir, { recursive: true });
    for await (const event of watcher) if (event.eventType === "change") {
      const to = `${PagesDir}/${event.filename?.split(nodepath.sep)[1]}`.replace(".md", ".mdx");
      await checkDirectoryExist(PagesDir);
      console.log("⚙️ File changed: ", chalk.green(event.filename));
      await writeFile(`posts/${event.filename}`, to);
      await writeFrontmatter();
      await generateRSS();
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
    await fs.mkdir(dir, { recursive: true });
  }
}

async function writeFile(from, to) {
  const data = convertHtmlToJsx(await fs.readFile(from, { encoding: "utf8" }));
  await fs.writeFile(to, (await convertFrontmatter(data, from)).result, { encoding: "utf-8", flag: "w+" });
}

async function writeAllFiles() {
  const files = await fs.readdir(`posts/`, { recursive: true });
  for (const file of files.filter((file) => nodepath.extname(file) === ".md" || nodepath.extname(file) === ".mdx")) {
    const to = `${PagesDir}/${file?.split(nodepath.sep)[1]}`.replace(".md", ".mdx");
    await checkDirectoryExist(PagesDir);
    await writeFile(`posts/${toUnix(file)}`, to);
  }
}

async function convertFrontmatter(input, path) {
  const layout = await fs.readFile(LayoutsDir, { encoding: "utf8" });
  const [top, bottom] = layout.split("{children}");

  const raw = matter(input);
  const frontmatter = {
    ...raw.data,
    slug: path.split(nodepath.sep)[2].replace(".md", ""),
    url: `${DatenshiURL}/blog/${path.split(nodepath.sep)[2].replace(".md", "")}`
  };

  const missingFrontmatter = requiredFrontmatter.filter(prop => !frontmatter.hasOwnProperty(prop) || frontmatter[prop] === "" || frontmatter[prop] === null || frontmatter[prop] === undefined);

  try {
    if (missingFrontmatter.length > 0) {
      throw new Error(`❌ Missing or has empty values for the following required frontmatter: ${chalk.red.bold(missingFrontmatter.join(", "))} at (file://${PostsDir}${path.replace("posts", "")})`);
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
  for (const file of files.filter((file) => nodepath.extname(file) === ".md" || nodepath.extname(file) === ".mdx")) {
    const data = await fs.readFile(`posts/${file}`, { encoding: "utf8" });
    results.push((await convertFrontmatter(data, `posts/${toUnix(file)}`)).frontmatter);
  }
  return await fs.writeFile(FrontmatterDir, JSON.stringify(results), { encoding: "utf8", flag: "w+" });
}

async function deleteDir() {
  const files = await fs.readdir(PagesDir, { recursive: true });
  for (const file of files.filter((file) => nodepath.extname(file) === ".mdx")) {
    await fs.rm(`${PagesDir}/${file}`, { recursive: true, force: true });
  }
  await fs.rm(FeedDir, { recursive: true, force: true });
}

async function generateRSS() {
  const posts = JSON.parse(await fs.readFile(FrontmatterDir, { encoding: "utf8" }));
  const feedOptions = {
    title: "DATENSHI",
    description: "Welcome to our community, we are based from Indonesia and growing community, we have multi gaming community server between osu! and Minecraft, the main community it was osu! private server who it’s the first one in our Country and the sub-community it’s Minecraft with Survival Gamemode, Come and Join Us!",
    site_url: "https://datenshi.pw/",
    pubDate: new Date(),
    generator: "Yohane",
    copyright: `All rights reserved ${new Date().getFullYear()}`
  };
  const feed = new RSS(feedOptions);
  posts.forEach((post) => {
    const category = post.category.trim().split(",");
    feed.item({
      title: post.title,
      description: post.description,
      url: post.url,
      author: post.author,
      categories: category,
      date: new Date(post.date)
    });
  });
  const result = feed.xml(true).replace(/&/g, "&amp;").replaceAll(/<!\[CDATA\[|\]\]>/g, "");
  return fs.writeFile(FeedDir, result, { flag: "w+" });
}

export default async function init() {
  console.log("🔎 Watching Markdown from ", chalk.blue.bold(PostsDir));
  console.log("📝 Successfully write markdown to", chalk.green.bold(PagesDir), "\n📝 Successfully write frontmatter to", chalk.green.bold(FrontmatterDir));
  writeAllFiles();
  watchLayout();
  watchPosts();
  await writeFrontmatter();
  await generateRSS();
}

if (process.argv[2] === "build") {
  console.log(chalk.blue("🚚 Building Markdown..."));
  await deleteDir();
  await writeAllFiles();
  await writeFrontmatter();
  await generateRSS();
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


function toUnix(input) {
  return input.split(nodepath.sep).join("/")
}
