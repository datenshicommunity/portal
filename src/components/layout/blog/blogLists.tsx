import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";
import Image from "@/components/ui/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

function BlogLists({
  posts,
  showFilter = true,
  firstColumn = 2,
  selectCategory = "all",
  limit = 8,
  infiniteScroll = true,
  showTag = false,
}: {
  showFilter?: boolean;
  firstColumn?: number;
  selectCategory?: string;
  limit?: number;
  infiniteScroll?: boolean;
  showTag?: boolean;
  posts: {
    date: string;
    title: string;
    description?: string;
    image: string;
    category: string;
    author: string;
    tag: string;
    slug: string;
  }[];
}) {
  const [category, setCategory] = useState(selectCategory);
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

  const categoryParams = searchParams?.get("c");
  useEffect(() => {
    if (categoryParams) {
      setCategory(categoryParams);
    }
  }, [categoryParams]);

  useEffect(() => {
    setLimitPosts(limit);
  }, [posts]);

  const filteredPosts = posts
    .filter((post) => category === "all" || post.category === category)
    .sort((a, b) => (+a.date < +b.date ? 1 : -1))
    .splice(0, limitPosts);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (
            limitPosts >=
            posts.filter((post) => category === "all" || post.category === category).length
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

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize(); // Check initially
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCategoryChange = (category: string) => {
    setLimitPosts(limit);
    setCategory(category);
    router.replace(`${currentPath}?c=${category}`, { scroll: false });
  };

  const categories = [
    { label: 'ALL', value: 'all' },
    { label: 'osu!', value: 'osu' },
    { label: 'MINECRAFT', value: 'minecraft' },
    { label: 'OTHER', value: 'other' },
  ];

  return (
    <>
      {showFilter && (
        <div className="flex justify-center gap-2 mb-10">
          {isMobile ? (
            <select
              className="p-2 bg-primary-500 rounded-full font-bold px-2"
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  <p>
                    {cat.label}
                  </p>
                </option>
              ))}
            </select>
          ) : (
            categories.map((cat) => (
              <Button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                variant={category === cat.value ? 'default' : 'ghost'}
                size="sm"
              >
                {cat.label}
              </Button>
            ))
          )}
        </div>
      )}
      <div className="grid grid-cols-12">
        {hasMounted &&
          filteredPosts.map((post, index) => (
            <div
              key={index}
              style={{ gridColumn: `span ${index > 1 ? 4 : 12 / firstColumn}` }}
              className="group hover:bg-card transition-colors duration-300 rounded-2xl"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="flex flex-col gap-2 mb-10 p-4 h-full">
                  <div className="rounded-xl overflow-hidden">
                    <Image
                      className="aspect-[16/9] object-cover group-hover:scale-110 duration-300"
                      key={post.image}
                      alt={post.title}
                      src={post.image}
                      width={index > 1 ? 400 : 600}
                      height={index > 1 ? 250 : 375}
                    />
                  </div>
                  <div>
                    <p className="text-b2">
                      {new Date(post.date).toLocaleDateString(
                        Intl.NumberFormat().resolvedOptions().locale,
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                      <Link href={`/blog?q=${post.category}`}>
                        <span className="ml-2 text-primary-200 hover:underline">
                          {post.category.toLocaleUpperCase()}
                        </span>
                      </Link>
                    </p>
                    <p className="text-h4 font-bold truncate">{post.title}</p>
                  </div>
                  {showTag && (
                    <div className="flex gap-2 flex-wrap">
                      {post.tag.split(",").map((el) => (
                        <Link
                          className="text-primary-50/80 hover:text-white px-4 py-1 text-b3 font-bold rounded-full border border-primary-50 hover:bg-primary-500 cursor-pointer transition-colors"
                          key={el}
                          href={"/blog/search?q=%23" + el.trim()}
                        >
                          #{el.trim()}
                        </Link>
                      ))}
                    </div>
                  )}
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
