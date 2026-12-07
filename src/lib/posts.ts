import type { PortableTextBlock } from "@portabletext/react";

// Post types and pure helpers, safe to import from browser code (no Sanity client here).

export interface SanityImage {
  url: string;
  width: number;
  height: number;
  alt?: string;
  assetId: string;
}

export interface PostSummary {
  title: string;
  slug: string;
  publishedAt: string;
  description: string;
  author: string;
  tags: string[];
  language: "id" | "en";
  cover: SanityImage;
}

export interface Post extends PostSummary {
  body: PortableTextBlock[];
}

export const getTags = (post: Pick<PostSummary, "tags">) =>
  post.tags.map((tag) => tag.trim().toLowerCase());

// Rare shared tags say more about a post than common ones, so they weigh more.
export function findRelated(post: PostSummary, posts: PostSummary[], limit = 3) {
  const tagCounts = new Map<string, number>();
  posts.forEach((p) =>
    getTags(p).forEach((tag) => tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1)),
  );
  const wanted = getTags(post);

  return posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: getTags(p)
        .filter((tag) => wanted.includes(tag))
        .reduce((total, tag) => total + 1 / (tagCounts.get(tag) || 1), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || +new Date(b.p.publishedAt) - +new Date(a.p.publishedAt))
    .slice(0, limit)
    .map(({ p }) => p);
}
