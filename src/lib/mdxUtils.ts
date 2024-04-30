import fs from "node:fs/promises";
import { compileMDX } from "next-mdx-remote/rsc";
import type { JSXElementConstructor, ReactElement } from "react";
import remarkGfm from "remark-gfm";

export type TFrontmatter = {
  date: Date;
  layout: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: string;
  author: string;
  paginate: boolean;
};

export async function getOrganizedPosts() {
  let posts = [];
  const folders = await fs.readdir(`posts/`);
  for (const folder of folders) {
    const files = await fs.readdir(`posts/${folder}`);
    const category: {
      name: string;
      data: {
        name: string;
        frontmatter: TFrontmatter;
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
        frontmatter: markdown.frontmatter as unknown as TFrontmatter,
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
    const category: {
      name: string;
      data: {
        name: string;
        content: ReactElement<any, string | JSXElementConstructor<any>>;
        frontmatter: TFrontmatter;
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
          mdxOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      });
      posts.push({
        name: file.split(".")[0],
        category: folder,
        content: markdown.content,
        frontmatter: markdown.frontmatter as unknown as TFrontmatter,
      });
    }
  }
  return posts;
}

export async function getPost(name: string) {
  const files = await getAllPosts();
  return files.filter((file) => file.name === name)[0];
}
