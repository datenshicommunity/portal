import fs from "node:fs/promises";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import path from "node:path";

export type TPostFrontmatter = {
  date: Date;
  title: string;
  description: string;
  image: string;
  optimized_image: string;
  category: string;
  author: string;
  tag: string;
};

export type TPageFrontmatter = {};

export async function getOrganizedPosts() {
  let posts = [];
  const folders = await fs.readdir(`posts/`);
  for (const folder of folders) {
    const files = await fs.readdir(`posts/${folder}`);
    const category: {
      name: string;
      data: {
        name: string;
        frontmatter: TPostFrontmatter;
      }[];
    } = {
      name: folder,
      data: [],
    };
    for (const file of files) {
      const post = await fs.readFile(`posts/${folder}/${file}`);
      const markdown = await compileMDX({
        source: post,
        options: {
          parseFrontmatter: true,
        },
      });
      category.data.push({
        name: file.split(".")[0],
        frontmatter: markdown.frontmatter as unknown as TPostFrontmatter,
      });
    }
    posts.push(category);
  }
  return posts;
}

export async function getAllPosts() {
  let posts = [];
  const folders = await fs.readdir(`posts/`);
  for (const folder of folders) {
    const files = await fs.readdir(`posts/${folder}`);
    for (const file of files) {
      const post = await fs.readFile(`posts/${folder}/${file}`);
      const markdown = await compileMDX({
        source: post,
        options: {
          parseFrontmatter: true,
          mdxOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      });
      posts.push({
        name: file.split(".")[0],
        category: folder,
        content: markdown.content,
        frontmatter: markdown.frontmatter as unknown as TPostFrontmatter,
      });
    }
  }
  return posts;
}

export async function getPost(name: string) {
  const files = await getAllPosts();
  return files.filter((file) => file.name === name)[0];
}

export async function getAllPages() {
  let pages = [];
  const files = await fs.readdir(`src/app/`, { withFileTypes: true });
  const mdFiles = files.filter(
    (file) => path.extname(file.name).toLowerCase() === ".md",
  );
  for (const file of mdFiles) {
    const page = await fs.readFile(`src/app/${file.name}`);
    const markdown = await compileMDX({
      source: page,
      options: {
        parseFrontmatter: true,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      },
    });
    pages.push({
      name: file.name.split(".")[0],
      content: markdown.content,
      frontmatter: markdown.frontmatter as unknown as TPageFrontmatter,
    });
  }
  return pages;
}

export async function getPage(name: string) {
  const files = await getAllPages();
  return files.filter((file) => file.name === name)[0];
}
