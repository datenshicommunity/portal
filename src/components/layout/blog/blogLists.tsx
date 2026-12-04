import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";
import Image from "@/components/ui/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import BackToTopButton from "@/components/ui/backToTop";

const MIN_POSTS_PER_CHIP = 3;

const getTags = (tag: string) => tag.split(",").map((el) => el.trim().toLowerCase());

function BlogLists({
  posts,
  showFilter = true,
  firstColumn = 2,
  limit = 8,
  infiniteScroll = true,
  showTag = false,
}: {
  showFilter?: boolean;
  firstColumn?: number;
  limit?: number;
  infiniteScroll?: boolean;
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
  const [limitPosts, setLimitPosts] = useState(limit);
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const observerTarget = useRef(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPath = usePathname();

  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  // `c` is the old category parameter; every old category also exists as a tag.
  const activeTag = searchParams?.get("tag") || searchParams?.get("c") || "all";

  useEffect(() => {
    setLimitPosts(limit);
  }, [posts]);

  const matchingPosts = posts.filter(
    (post) => activeTag === "all" || getTags(post.tag).includes(activeTag),
  );
  const filteredPosts = matchingPosts.slice(0, limitPosts);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (limitPosts >= matchingPosts.length) return;
          setLoading(true);
          const timer = setTimeout(() => {
            setLimitPosts(limitPosts + 6);
            setLoading(false);
          }, 1000);

          return () => clearTimeout(timer);
        }
      },
      { threshold: 1 },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [observerTarget, limitPosts, activeTag]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleTagChange = (tag: string) => {
    setLimitPosts(limit);
    router.replace(tag === "all" ? `${currentPath}` : `${currentPath}?tag=${encodeURIComponent(tag)}`, {
      scroll: false,
    });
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
      <div className={`grid ${isMobile ? "grid-cols-1" : "grid-cols-12"} mt-12`}>
        {hasMounted &&
          filteredPosts.map((post, index) => (
            <div
              key={index}
              style={{ gridColumn: `span ${index > 1 ? 4 : 12 / firstColumn}` }}
              className="group hover:bg-card transition-colors duration-300 rounded-2xl"
            >
              <div className="flex flex-col gap-3 mb-6 md:p-4 h-full">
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
                    {new Date(post.date).toLocaleDateString(Intl.NumberFormat().resolvedOptions().locale, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                    <Link href={`/blog?tag=${encodeURIComponent(getTags(post.tag)[0])}`}>
                      <span className="ml-2 font-bold text-primary-200 hover:underline">
                        #{getTags(post.tag)[0]}
                      </span>
                    </Link>
                  </p>
                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-b1 font-bold leading-snug line-clamp-2 hover:text-primary-200">{post.title}</h3>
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
      {loading && (
        <div className="w-full grid place-items-center -mb-4">
          <Loading />
        </div>
      )}

      {infiniteScroll && <span ref={observerTarget} />}
    </>
  );
}

export default BlogLists;
