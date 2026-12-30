import Image from "next/image";
import Link from "next/link";
import { formatPostDate } from "@/lib/postDate";
import type { PostSummary } from "@/lib/posts";
import { sanityLoader } from "@/lib/sanityImage";

/** The newest posts: two large, three below them. Phones get the first three. */
export default function News({ posts }: { posts: PostSummary[] }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-6">
      {posts.map((post, i) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className={`group overflow-hidden rounded-[18px] bg-card/80 ring-1 ring-inset ring-white/15 transition duration-300 hover:-translate-y-1 hover:bg-muted ${
            i < 2 ? "md:col-span-3" : "md:col-span-2"
          } ${i > 2 ? "max-md:hidden" : ""}`}
        >
          <Image
            loader={sanityLoader}
            src={post.cover.url}
            alt=""
            width={800}
            height={420}
            sizes={i < 2 ? "(min-width: 768px) 640px, 100vw" : "(min-width: 768px) 420px, 100vw"}
            className="aspect-[1200/630] w-full object-cover"
          />
          <div className="p-5 md:px-6">
            <time dateTime={post.publishedAt} className="text-sm text-primary-50/75">
              {formatPostDate(post.publishedAt)}
            </time>
            <h3 className={`mt-0.5 font-bold leading-snug text-pretty ${i < 2 ? "text-xl md:text-[26px] md:leading-tight" : "text-lg"}`}>
              {post.title}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
}
