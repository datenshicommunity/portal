import React from "react";
import Link from "next/link";
import Image from "next/image";
import { sanityLoader } from "@/lib/sanityImage";
import type { PostSummary } from "@/lib/posts";

function RelatedPosts({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="not-prose mt-12 mb-10 border-t border-white/10 pt-8">
      <div className="text-h4 font-bold mb-4">Related posts</div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col gap-2 rounded-2xl bg-card p-3"
          >
            <Image
              loader={sanityLoader}
              src={post.cover.url}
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
