import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";
import BackToTopButton from "@/components/ui/backToTop";
import { formatPostDate } from "@/lib/postDate";

const MIN_POSTS_PER_CHIP = 3;

const getTags = (tag: string) => tag.split(",").map((el) => el.trim().toLowerCase());

// Every post is in the server-rendered HTML, so crawlers can follow a link to each one.
function BlogLists({
  posts,
  showFilter = true,
  firstColumn = 2,
  limit,
  showTag = false,
}: {
  showFilter?: boolean;
  firstColumn?: number;
  limit?: number;
  showTag?: boolean;
  posts: {
    date: string;
    title: string;
    description?: string;
    image: string;
    author: string;
    tag: string;
    slug: string;
  }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPath = usePathname();

  // `c` is the old category parameter; every old category also exists as a tag.
  // The query is empty during hydration, so the first render matches the static HTML.
  const activeTag = searchParams?.get("tag") || searchParams?.get("c") || "all";

  const filteredPosts = posts
    .filter((post) => activeTag === "all" || getTags(post.tag).includes(activeTag))
    .slice(0, limit);

  const handleTagChange = (tag: string) => {
    router.replace(
      tag === "all" ? `${currentPath}` : `${currentPath}?tag=${encodeURIComponent(tag)}`,
      {
        scroll: false,
      },
    );
  };

  // Chips come from the posts themselves, so a new topic needs no code change.
  const tagCounts = new Map<string, number>();
  posts.forEach((post) =>
    getTags(post.tag).forEach((tag) => tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1)),
  );
  const filterTags = [...tagCounts]
    .filter(([tag, count]) => count >= MIN_POSTS_PER_CHIP && tag !== "other")
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag);
  if (activeTag !== "all" && !filterTags.includes(activeTag)) filterTags.push(activeTag);

  return (
    <>
      <BackToTopButton />
      {showFilter && (
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {["all", ...filterTags].map((tag) => (
            <Button
              key={tag}
              onClick={() => handleTagChange(tag)}
              variant={activeTag === tag ? "default" : "ghost"}
              size="sm"
              aria-pressed={activeTag === tag}
            >
              {tag === "all" ? "All" : `#${tag}`}
            </Button>
          ))}
        </div>
      )}
      <div
        className={`grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-y-6 ${showFilter ? "mt-12" : ""}`}
      >
        {filteredPosts.map((post, index) => (
          <div
            key={post.slug}
            // Spans apply from md up only: on one column they would create extra, empty tracks.
            className={`group hover:bg-card transition-colors duration-300 rounded-2xl ${
              index > 1 || firstColumn === 3 ? "md:col-span-4" : "md:col-span-6"
            }`}
          >
            <div className="flex flex-col gap-3 md:p-4 h-full">
              <Link href={`/blog/${post.slug}`} className="rounded-xl overflow-hidden">
                <Image
                  className="aspect-[16/9] w-full object-cover group-hover:scale-105 duration-300"
                  key={post.image}
                  alt={post.title}
                  src={post.image}
                  width={index > 1 ? 400 : 600}
                  height={index > 1 ? 250 : 375}
                />
              </Link>
              <div className="flex flex-col gap-1">
                <p className="text-b3 text-neutral-mid">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <Link href={`/blog?tag=${encodeURIComponent(getTags(post.tag)[0])}`}>
                    <span className="ml-2 font-bold text-primary-200 hover:underline">
                      #{getTags(post.tag)[0]}
                    </span>
                  </Link>
                </p>
                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-b1 font-bold leading-snug line-clamp-2 hover:text-primary-200">
                    {post.title}
                  </h3>
                </Link>
              </div>
              {showTag && (
                <div className="flex gap-2 flex-wrap mt-auto">
                  {post.tag.split(",").map((el) => (
                    <Link
                      className="text-primary-50/80 hover:text-white px-3 py-0.5 text-b3 rounded-full border border-white/25 hover:bg-primary-500 cursor-pointer transition-colors"
                      key={el}
                      href={"/blog/search?q=%23" + el.trim()}
                    >
                      #{el.trim()}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default BlogLists;
