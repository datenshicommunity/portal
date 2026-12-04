import React from "react";
import Link from "next/link";
// next/image directly: the fading wrapper stays invisible if the file loads before hydration.
import Image from "next/image";
import Posts from "@/lib/MDXfm.json";

const getTags = (tag: string) => tag.split(",").map((el) => el.trim().toLowerCase());

const tagCounts = new Map<string, number>();
Posts.forEach((post) =>
  getTags(post.tag).forEach((tag) => tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1)),
);

// Rare shared tags say more about a post than common ones, so they weigh more.
function findRelated(slug: string, tags: string, limit: number) {
  const wanted = getTags(tags);
  return Posts.filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      score: getTags(post.tag)
        .filter((tag) => wanted.includes(tag))
        .reduce((total, tag) => total + 1 / (tagCounts.get(tag) || 1), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || +new Date(b.post.date) - +new Date(a.post.date))
    .slice(0, limit)
    .map(({ post }) => post);
}

function RelatedPosts({ slug, tags }: { slug: string; tags: string }) {
  const related = findRelated(slug, tags, 3);
  if (related.length === 0) return null;

  return (
    <section className="not-prose mt-12 mb-10 border-t border-white/10 pt-8">
      <div className="text-h4 font-bold mb-4">Related posts</div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {related.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col gap-2 rounded-2xl bg-card p-3"
          >
            <Image
              src={post.image}
              alt={post.title}
              width={400}
              height={225}
              className="aspect-[16/9] !h-auto !mb-0 object-cover rounded-xl"
            />
            <span className="text-b2 font-bold leading-snug line-clamp-2 group-hover:text-primary-200">
              {post.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default RelatedPosts;
