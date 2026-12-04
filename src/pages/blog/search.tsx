import React, { Suspense } from "react";
import Posts from "@/lib/MDXfm.json";
import { useSearchParams } from "next/navigation";
import NotFound from "@/components/layout/blog/notFound";
import BlogLists from "@/components/layout/blog/blogLists";

function Search() {
  const param = useSearchParams();
  const searchValue = param?.get("q") as string;

  if (!searchValue) {
    return <NotFound searchValue={searchValue}></NotFound>;
  }

  const filteredPosts = Posts.filter((post) => {
    if (searchValue.startsWith("#")) {
      const wanted = searchValue.slice(1).toLowerCase();
      return post.tag.split(",").some((tag) => tag.trim().toLowerCase() === wanted);
    }

    return post.title.toLowerCase().includes(searchValue!.toLowerCase());
  });

  if (filteredPosts.length === 0) {
    return <NotFound searchValue={searchValue}></NotFound>;
  }

  return (
    <main className="max-w-7xl mx-auto px-8 py-4">
      <div className="mt-2 mb-6 md:my-8">
        <h1 className="font-bold text-b2 md:text-h3">
          Search result for <span className="text-primary-200">{searchValue}</span>
        </h1>
      </div>
      <BlogLists showFilter={false} firstColumn={3} posts={filteredPosts} />
    </main>
  );
}

export default Search;
