import React from "react";
import Link from "next/link";
import Image from "next/image";
import { sanityLoader } from "@/lib/sanityImage";
import { formatPostDate } from "@/lib/postDate";
import type { PostSummary } from "@/lib/posts";

// Uses spans and divs on purpose: the post typography styles every <p> as body text.
function PostHeader({ post, hideCover = false }: { post: PostSummary; hideCover?: boolean }) {
  return (
    <header className="post-header not-prose flex flex-col gap-4 mt-4 mb-8">
      <Link href="/blog" className="text-b2 text-primary-200 hover:underline w-fit">
        ← Blog
      </Link>
      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Link
            key={tag}
            href={`/blog?tag=${encodeURIComponent(tag.trim().toLowerCase())}`}
            className="px-3 py-0.5 text-b3 rounded-full border border-white/25 text-primary-50/80 hover:text-white hover:bg-primary-500 transition-colors"
          >
            #{tag.trim()}
          </Link>
        ))}
      </div>
      <h1 className="font-bold leading-tight text-balance">{post.title}</h1>
      <div className="text-b2 text-primary-50/60">
        <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time> · by{" "}
        {post.author}
      </div>
      {!hideCover && (
        <Image
          loader={sanityLoader}
          src={post.cover.url}
          alt={post.cover.alt || post.title}
          width={post.cover.width}
          height={post.cover.height}
          priority
          className="!h-auto !mb-0 rounded-2xl"
        />
      )}
    </header>
  );
}

export default PostHeader;
