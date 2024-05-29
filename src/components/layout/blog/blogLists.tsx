"use client";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";
import { type TPostFrontmatter } from "@/lib/mdxUtils";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { Suspense } from "react";

function BlogLists({
  posts,
  showFilter = true,
  firstColumn = 2,
  selectCategory = "all",
  limit = 8,
  infiniteScroll = true,
}: {
  showFilter?: boolean;
  firstColumn?: number;
  selectCategory?: string;
  limit?: number;
  infiniteScroll?: boolean;
  posts: {
    name: string;
    path: string;
    content: React.ReactElement<any, string | React.JSXElementConstructor<any>>;
    frontmatter: TPostFrontmatter;
  }[];
}) {
  const [category, setCategory] = React.useState(selectCategory);
  const [limitPosts, setLimitPosts] = React.useState(limit);
  const [loading, setLoading] = React.useState(false);
  const observerTarget = React.useRef(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPath = usePathname();

  const [hasMounted, setHasMounted] = React.useState(false);
  React.useEffect(() => {
    setHasMounted(true);
  }, []);

  const categoryParams = searchParams.get("c");
  React.useEffect(() => {
    if (categoryParams) {
      setCategory(categoryParams);
    }
  }, [categoryParams]);

  React.useEffect(() => {
    setLimitPosts(limit);
  }, [posts]);

  const filteredPosts = posts
    .filter(
      (post) => category === "all" || post.frontmatter.category === category,
    )
    .sort((a, b) => (+a.frontmatter.date < +b.frontmatter.date ? 1 : -1))
    .splice(0, limitPosts);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (
            limitPosts >=
            posts.filter(
              (post) =>
                category === "all" || post.frontmatter.category === category,
            ).length
          )
            return;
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
  }, [observerTarget, limitPosts, category]);

  const handleCategoryChange = (category: string) => {
    setLimitPosts(limit);
    setCategory(category);
    router.replace(`${currentPath}?c=${category}`, { scroll: false });
  };

  return (
    <>
      {showFilter && (
        <div className="flex justify-center gap-2 mb-10">
          <Button
            onClick={() => handleCategoryChange("all")}
            variant={category === "all" ? "default" : "ghost"}
            size="sm"
          >
            ALL
          </Button>
          <Button
            onClick={() => handleCategoryChange("osu")}
            variant={category === "osu" ? "default" : "ghost"}
            size="sm"
          >
            OSU!
          </Button>
          <Button
            onClick={() => handleCategoryChange("minecraft")}
            variant={category === "minecraft" ? "default" : "ghost"}
            size="sm"
          >
            MINECRAFT
          </Button>
          <Button
            onClick={() => handleCategoryChange("other")}
            variant={category === "other" ? "default" : "ghost"}
            size="sm"
          >
            OTHER
          </Button>
        </div>
      )}
      <div className="grid grid-cols-12 gap-4">
        {hasMounted &&
          filteredPosts.map((post, index) => (
            <div
              key={index}
              className={
                index > 1 ? "col-span-4" : `col-span-${12 / firstColumn}`
              }
            >
              <Link
                href={`/blog/${post.path.replace("/", "%2F").replace(".md", "")}`}
              >
                <div className="flex flex-col gap-2 mb-10 group">
                  <div className="rounded-xl overflow-hidden">
                    <Image
                      className="aspect-[16/10] object-cover group-hover:scale-110 transition-transform duration-300 ease-out"
                      key={index}
                      alt={post.name}
                      src={post.frontmatter.image}
                      width={index > 1 ? 400 : 600}
                      height={index > 1 ? 250 : 375}
                    />
                  </div>
                  <div>
                    <p className="text-b2">
                      {post.frontmatter.date.toLocaleDateString(
                        Intl.NumberFormat().resolvedOptions().locale,
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                      <span className="ml-2 text-primary-200">
                        {post.frontmatter.category.toLocaleUpperCase()}
                      </span>
                    </p>
                    <p className="text-h4 font-bold">
                      {post.frontmatter.title}
                    </p>
                  </div>
                </div>
              </Link>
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
