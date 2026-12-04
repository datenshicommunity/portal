import React from "react";
import Link from "next/link";
// next/image directly: the fading wrapper stays invisible if the file loads before hydration.
import Image from "next/image";

interface PostHeaderProps {
  title: string;
  date: string;
  author: string;
  tags: string;
  image: string;
  hideCover?: boolean;
}

// Uses spans and divs on purpose: the post typography styles every <p> as body text.
function PostHeader({ title, date, author, tags, image, hideCover = false }: PostHeaderProps) {
  return (
    <header className="post-header not-prose flex flex-col gap-4 mt-4 mb-8">
      <Link href="/blog" className="text-b2 text-primary-200 hover:underline w-fit">
        ← Blog
      </Link>
      <div className="flex flex-wrap gap-2">
        {tags.split(",").map((tag) => (
          <Link
            key={tag}
            href={`/blog?tag=${encodeURIComponent(tag.trim().toLowerCase())}`}
            className="px-3 py-0.5 text-b3 rounded-full border border-white/25 text-primary-50/80 hover:text-white hover:bg-primary-500 transition-colors"
          >
            #{tag.trim()}
          </Link>
        ))}
      </div>
      <h1 className="font-bold leading-tight text-balance">{title}</h1>
      <div className="text-b2 text-primary-50/60">
        {date} · by {author}
      </div>
      {!hideCover && (
        <Image
          src={image}
          alt={title}
          width={1200}
          height={630}
          priority
          className="!h-auto !mb-0 rounded-2xl"
        />
      )}
    </header>
  );
}

export default PostHeader;
