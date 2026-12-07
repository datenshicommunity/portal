import fs from "node:fs/promises";
import nodepath from "node:path";
import { existsSync } from "node:fs";
import matter from "gray-matter";
import { fileURLToPath } from "node:url";
import convertHtmlToJsx from "./htmltojsx.mjs";
import chalk from "chalk";
import RSS from "rss";
import * as prettier from "prettier";

const __filename = fileURLToPath(import.meta.url);
const __dirname = nodepath.dirname(__filename);
const PostsDir = nodepath.resolve(__dirname, "../../posts");
const PagesDir = nodepath.resolve(__dirname, "../pages/blog");
const FrontmatterDir = nodepath.resolve(__dirname, "../lib/MDXfm.json");
const LayoutsDir = nodepath.resolve(__dirname, "../components/layout/blog/layout.mdx");
const FeedDir = nodepath.resolve(__dirname, "../../public/feed.xml");
const RootPagesDir = nodepath.resolve(__dirname, "../pages/");
const SitemapDir = nodepath.resolve(__dirname, "../../public/sitemap.xml");
const NextJSConfig = nodepath.resolve(__dirname, "../../next.config.mjs");

let OriginalFiles = new Set(await fs.readdir(PostsDir, { recursive: true }));

const requiredFrontmatter = [
  "date",
  "title",
  "description",
  "image",
  "author",
  "tag",
  "slug",
  "url",
]; // slug & url are auto generated *DO NOT ADD MANUALLY*

const DatenshiURL = "https://datenshi.pw";

// Posts are written in Indonesian or English. A `lang` frontmatter value wins;
// otherwise the language with more common function words in the post is used.
const LangWords = {
  id: /\b(yang|dan|untuk|kami|dengan|akan|ini|sudah|bisa|tidak|di|ke|dari|kamu|kembali|sekarang|setelah|baru)\b/g,
  en: /\b(the|and|for|with|will|this|you|our|is|are|to|of|in)\b/g,
};

function detectLang(raw) {
  const text = `${raw.data.title} ${raw.data.description} ${raw.content}`.toLowerCase();
  const count = (re) => (text.match(re) || []).length;
  return count(LangWords.id) > count(LangWords.en) ? "id" : "en";
}

async function watchPosts() {
  try {
    const watcher = fs.watch(PostsDir, { recursive: true });
    for await (const event of watcher)
      if (event.eventType === "rename") {
        const filepath = `${PagesDir}/${event.filename?.split(nodepath.sep)[1].replace(".md", ".mdx")}`;
        if (existsSync(filepath)) {
          await fs.rm(filepath, { recursive: true });
        }
        const newFiles = await checkFilesChanges(PostsDir);
        if (newFiles.addedFiles.length === 0 && newFiles.removedFiles.length > 0) {
          console.log("⚙️ File removed:", chalk.green(newFiles.removedFiles.join(", ")));
        }
        newFiles.addedFiles.forEach(async (file, _) => {
          if (newFiles.addedFiles.length > 0 && newFiles.removedFiles.length > 0) {
            console.log(
              "⚙️ File renamed from",
              chalk.blue(newFiles.removedFiles[_]),
              "to",
              chalk.green(file),
            );
          } else if (newFiles.addedFiles.length > 0 && newFiles.removedFiles.length === 0) {
            console.log("⚙️ File added:", chalk.green(file));
          }
          const to = `${PagesDir}/${file?.split(nodepath.sep)[1]}`.replace(".md", ".mdx");
          await checkDirectoryExist(PagesDir);
          await writeFile(`posts/${file}`, to);
          await writeFrontmatter();
          await generateRSS();
        });
      } else {
        const to = `${PagesDir}/${event.filename?.split(nodepath.sep)[1]}`.replace(".md", ".mdx");
        await checkDirectoryExist(PagesDir);
        console.log("⚙️ File changed:", chalk.green(event.filename));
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
    for await (const event of watcher)
      if (event.eventType === "change") {
        console.log("⚙️ Layout has been changed,", chalk.blue("Reloading..."));
        await writeAllFiles();
      }
  } catch (e) {
    console.error(e);
  }
}

//NOTE - NOT USED (Netlify only)

// async function watchRedirects() {
//   try {
//     const watcher = fs.watch(RootPagesDir);
//     for await (const event of watcher) {
//       if (event.filename.endsWith(".mdx") || event.filename.endsWith(".md")) {
//         if (event.eventType === "change") {
//           const f = await fs.readFile(`${RootPagesDir}/${event.filename}`);
//           const data = matter(f).data;
//           if (data.permalink) {
//             console.log("⚙️ Redirects has been changed,", chalk.blue("Reloading..."));
//             writeRedirects();
//           }
//         } else if (event.eventType === "rename") {
//           writeRedirects();
//         }
//       }
//     }
//   } catch (e) {
//     console.error(e);
//   }
// }

// async function writeRedirects() {
//   const files = await fs.readdir(RootPagesDir);
//   const nextConfigFile = await fs.readFile(NextJSConfig, { encoding: "utf-8" });
//   const nextConfigRegex = /const nextConfig\s*=\s*{([\s\S]*?)\n}/;
//   const match = nextConfigFile.match(nextConfigRegex)[1];
//   const redirectConfig = new Set();

//   for (const file of files.filter(
//     (file) => nodepath.extname(file) === ".md" || nodepath.extname(file) === ".mdx",
//   )) {
//     const f = await fs.readFile(`${RootPagesDir}/${file}`);
//     const data = matter(f).data;
//     if (data.permalink) {
//       redirectConfig.add({
//         source: data.permalink,
//         destination: data.redirect_to,
//         permanent: true,
//       });
//     }
//   }
//   const redirectsRegex = /redirects\(\)\s*{\s*return\s*\[[\s\S]*?\];?\s*},?/g;
//   const redirectsFunction = `redirects() {return [${JSON.stringify(...redirectConfig)}] },`;
//   const nextConfig =
//     match.replace(redirectsRegex, "") + (redirectConfig.size > 0 ? redirectsFunction : "");
//   const result = nextConfigFile.replace(match, nextConfig);

//   fs.writeFile(NextJSConfig, await prettier.format(result, { parser: "babel" }), {
//     encoding: "utf-8",
//   });
// }

async function checkDirectoryExist(dir) {
  if (existsSync(dir)) {
    return true;
  } else {
    await fs.mkdir(dir, { recursive: true });
  }
}

async function checkFilesChanges(dir) {
  const updatedFiles = new Set(await fs.readdir(dir, { recursive: true }));
  const addedFiles = [...updatedFiles].filter((x) => !OriginalFiles.has(x));
  const removedFiles = [...OriginalFiles].filter((x) => !updatedFiles.has(x));
  OriginalFiles = updatedFiles;
  return { removedFiles, addedFiles };
}

async function writeFile(from, to) {
  const data = convertHtmlToJsx(await fs.readFile(from, { encoding: "utf8" }));
  try {
    await fs.writeFile(
      to,
      await prettier.format((await convertFrontmatter(data, from)).result, { parser: "mdx" }),
      { encoding: "utf-8", flag: "w+" },
    );
  } catch (e) {
    console.log(e);
  }
}

async function writeAllFiles() {
  const files = await fs.readdir(`posts/`, { recursive: true });
  for (const file of files.filter(
    (file) => nodepath.extname(file) === ".md" || nodepath.extname(file) === ".mdx",
  )) {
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
    slug: path.split("/")[2].replace(".md", ""),
    url: `${DatenshiURL}/blog/${path.split("/")[2].replace(".md", "")}`,
    lang: raw.data.lang || detectLang(raw),
  };

  const missingFrontmatter = requiredFrontmatter.filter(
    (prop) =>
      !frontmatter.hasOwnProperty(prop) ||
      frontmatter[prop] === "" ||
      frontmatter[prop] === null ||
      frontmatter[prop] === undefined,
  );

  try {
    if (missingFrontmatter.length > 0) {
      throw new Error(
        `❌ Missing or has empty values for the following required frontmatter: ${chalk.red.bold(missingFrontmatter.join(", "))} at (file://${PostsDir}${path.replace("posts", "")})`,
      );
    }
  } catch (e) {
    return console.error(e);
  }

  const head = [];
  Object.keys(frontmatter).forEach((key) => {
    // The date stays machine-readable; the page formats it for display.
    const value = key === "date" ? new Date(raw.data.date).toISOString() : String(frontmatter[key]);
    head.push(`export const ${key} = ${JSON.stringify(value)};`);
  });

  // Hide the header cover when the article body already shows the same image.
  head.push(`export const hideCover = ${raw.content.includes(String(frontmatter.image))};`);

  const result = head.join("\n") + "\n" + top + raw.content + "\n" + bottom.trim();
  return { result, frontmatter };
}

async function writeFrontmatter() {
  const files = await fs.readdir(`posts/`, { recursive: true });
  const results = [];
  for (const file of files.filter(
    (file) => nodepath.extname(file) === ".md" || nodepath.extname(file) === ".mdx",
  )) {
    const data = await fs.readFile(`posts/${file}`, { encoding: "utf8" });
    try {
      results.push((await convertFrontmatter(data, `posts/${toUnix(file)}`)).frontmatter);
    } catch (e) {
      console.log(e);
    }
  }
  return await fs.writeFile(
    FrontmatterDir,
    JSON.stringify(results.sort((a, b) => (+a.date < +b.date ? 1 : -1))),
    {
      encoding: "utf8",
      flag: "w+",
    },
  );
}

async function deleteDir() {
  const files = await fs.readdir(PagesDir, { recursive: true });
  for (const file of files.filter((file) => nodepath.extname(file) === ".mdx")) {
    await fs.rm(`${PagesDir}/${file}`, { recursive: true, force: true });
  }
  await fs.rm(FeedDir, { recursive: true, force: true });
  await fs.rm(SitemapDir, { force: true });
}

// Public pages worth indexing; blog posts are appended from their frontmatter.
const SitemapPages = [
  "",
  "/play",
  "/blog",
  "/community",
  "/about",
  "/contact",
  "/careers",
  "/terms-of-service",
  "/privacy-policy",
];

async function generateSitemap(posts) {
  const urls = [
    ...SitemapPages.map((page) => ({ loc: `${DatenshiURL}${page}` })),
    ...posts.map((post) => ({
      loc: post.url,
      lastmod: new Date(post.date).toISOString().slice(0, 10),
    })),
  ];
  const entries = urls.map(
    ({ loc, lastmod }) =>
      `  <url><loc>${encodeURI(loc).replace(/&/g, "&amp;")}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`,
  );
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
  ];
  return fs.writeFile(SitemapDir, xml.join("\n"), { flag: "w+" });
}

async function generateRSS() {
  const posts = JSON.parse(await fs.readFile(FrontmatterDir, { encoding: "utf8" }));
  const feedOptions = {
    title: "DATENSHI",
    description:
      "Welcome to our community, we are based from Indonesia and growing community, the main community is the osu! private server, the first one in our country. Come and Join Us!",
    site_url: "https://datenshi.pw/",
    pubDate: new Date(),
    generator: "Yohane",
    copyright: `All rights reserved ${new Date().getFullYear()}`,
  };
  const feed = new RSS(feedOptions);
  posts.forEach((post) => {
    const tags = post.tag.split(",").map((tag) => tag.trim());
    feed.item({
      title: post.title,
      description: post.description,
      url: post.url,
      author: post.author,
      categories: tags,
      date: new Date(post.date),
    });
  });
  await generateSitemap(posts);
  return fs.writeFile(FeedDir, feed.xml(true), { flag: "w+" });
}

export default async function init() {
  console.log("🔎 Watching Markdown from ", chalk.blue.bold(PostsDir));
  console.log(
    "📝 Successfully write markdown to",
    chalk.green.bold(PagesDir),
    "\n📝 Successfully write frontmatter to",
    chalk.green.bold(FrontmatterDir),
  );
  writeAllFiles();
  // writeRedirects();
  watchLayout();
  watchPosts();
  // watchRedirects();
  await writeFrontmatter();
  await generateRSS();
}

if (process.argv[2] === "build") {
  console.log(chalk.blue("🚚 Building Markdown..."));
  await deleteDir();
  await writeAllFiles();
  await writeFrontmatter();
  // await writeRedirects();
  await generateRSS();
  console.log(
    "📝 Successfully write markdown to",
    chalk.green.bold(PagesDir),
    "\n📝 Successfully write frontmatter to",
    chalk.green.bold(FrontmatterDir),
  );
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
  return input.replace(nodepath.sep, "/");
}
