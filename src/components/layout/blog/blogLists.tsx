import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";
import Image from "@/components/ui/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import BackToTopButton from "@/components/ui/backToTop";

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
  const dropdownRef = useRef<HTMLDivElement>(null);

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

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleCategoryChange = (category: string) => {
    setLimitPosts(limit);
    setCategory(category);
    router.replace(`${currentPath}?c=${category}`, { scroll: false });
    setIsOpen(false);
  };

  const categories = [
    { label: "ALL", value: "all" },
    { label: "osu!", value: "osu" },
    { label: "MINECRAFT", value: "minecraft" },
    { label: "OTHER", value: "other" },
  ];

  const selectedCategoryLabel = categories.find((cat) => cat.value === category)?.label || "ALL";

  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <BackToTopButton />
      {showFilter && (
        <div className="flex w-full justify-center gap-2 mb-10">
          {isMobile ? (
            <div className="grow flex w-full justify-center">
              <Button className="rounded-full w-3/4 justify-between" onClick={toggleDropdown}>
                {selectedCategoryLabel}
                <svg
                  className="w-5 h-5 ml-2 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="m 10.5 9 l 4.5 4.5 l 4.5 -4.5 l 1.5 1.5 l -6 5.379 l -6 -5.379 z" />
                </svg>
              </Button>

              <div
                ref={dropdownRef}
                className={`absolute z-10 flex flex-col left-1/2 transform -translate-x-1/2 mt-10 w-48 bg-primary-500 rounded-md shadow-lg transition-transform duration-300 ease-in-out 
                  ${isOpen ? "opacity-100 translate-y-2" : "opacity-0 translate-y-0"}`}
                style={{ maxHeight: isOpen ? "200px" : "0", overflow: "hidden" }}
              >
                {categories.map((cat) => (
                  <Button
                    onClick={() => handleCategoryChange(cat.value)}
                    className="grow px-4 py-2 hover:bg-primary-400"
                    variant={category === cat.value ? "default" : "ghost"}
                    key={cat.value}
                  >
                    {cat.label}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            categories.map((cat) => (
              <Button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                variant={category === cat.value ? "default" : "ghost"}
                size="sm"
              >
                {cat.label}
              </Button>
            ))
          )}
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
              <Link href={`/blog/${post.slug}`}>
                <div className="flex flex-col gap-2 mb-10 md:p-4 h-full">
                  <div className="rounded-xl overflow-hidden">
                    <Image
                      className="aspect-[16/9] w-full object-cover group-hover:scale-110 duration-300"
                      key={post.image}
                      alt={post.title}
                      src={post.image}
                      width={index > 1 ? 400 : 600}
                      height={index > 1 ? 250 : 375}
                    />
                  </div>
                  <div>
                    <p className="text-b3 md:text-b2 text-neutral-mid">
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
                    <p className="text-b1 md:text-h4 font-bold text-wrap">{post.title}</p>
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
