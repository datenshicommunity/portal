import fs from "node:fs/promises";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import path from "node:path";
import { convertHtmlToJsx } from "./jsxPropsConverter";

export type TPostFrontmatter = {
  date: Date;
  title: string;
  description: string;
  image: string;
  category: string;
  author: string;
  tag: string;
};

export type TPageFrontmatter = {
  image?: string;
};

async function readPostsDirectory() {
  const files = await fs.readdir(`posts/`, { recursive: true });
  const mdFiles = files.filter((file) => path.extname(file) === ".md");
  return mdFiles;
}

async function compileMarkdown(source: string) {
  const transformJsx = convertHtmlToJsx(source);
  return await compileMDX({
    source: transformJsx,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  });
}

export async function getAllPosts() {
  const files = await readPostsDirectory();

  let posts = [];
  for (const file of files) {
    const post = await fs.readFile(`posts/${file.trim()}`, "utf8");
    const markdown = await compileMarkdown(post);
    posts.push({
      name: file.trim().split(/\\/)[1].split(".")[0],
      content: markdown.content,
      path: file,
      frontmatter: markdown.frontmatter as unknown as TPostFrontmatter,
    });
  }
  return posts;
}

function limitArr(arr: Array<any>, count: number) {
  if (count > arr.length) {
    arr.length = 0;
  } else {
    arr.splice(-count, count);
  }
  return arr;
}

export async function getPosts(limit: number) {
  const files = await readPostsDirectory();
  const limitedFiles = limitArr(files, limit);

  let posts = [];
  for (const file of limitedFiles) {
    const post = await fs.readFile(`posts/${file.trim()}`, "utf8");
    const markdown = await compileMarkdown(post);
    posts.push({
      name: file.trim().split(/\\/)[1].split(".")[0],
      content: markdown.content,
      path: file,
      frontmatter: markdown.frontmatter as unknown as TPostFrontmatter,
    });
  }
  return posts;
}

export async function getPost(path: string) {
  const post = await fs.readFile(`posts/${path}.md`, "utf8");
  const markdown = await compileMarkdown(post);
  return {
    name: path.split(".")[0],
    content: markdown.content,
    path: path,
    frontmatter: markdown.frontmatter as unknown as TPostFrontmatter,
  };
}

async function readPagesDirectory() {
  const files = await fs.readdir(`src/app/`, { recursive: true });
  const mdFiles = files.filter((file) => path.extname(file) === ".md");
  return mdFiles;
}

export async function getAllPages() {
  const files = await readPagesDirectory();

  let pages = [];
  for (const file of files) {
    const post = await fs.readFile(`src/app/${file.trim()}`, "utf8");
    const markdown = await compileMarkdown(post);
    pages.push({
      name: file.trim().split(".")[0],
      content: markdown.content,
      path: file,
      frontmatter: markdown.frontmatter as unknown as TPageFrontmatter,
    });
  }
  return pages;
}

export async function getPage(path: string) {
  const post = await fs.readFile(`src/app/${path}.md`, "utf8");
  const markdown = await compileMarkdown(post);
  return {
    name: path.split(".")[0],
    content: markdown.content,
    path: path,
    frontmatter: markdown.frontmatter as unknown as TPageFrontmatter,
  };
}
