import React, { Suspense } from "react";
import { getAllPosts } from "@/lib/mdxUtils";
import BlogLists from "@/components/layout/blog/blogLists";
import NotFound from "@/components/layout/blog/notFound";

async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string };
}) {
  const posts = await getAllPosts();
  const searchValue = searchParams?.q;

  if (!searchValue) {
    return <NotFound searchValue={searchValue}></NotFound>;
  }

  const filteredPosts = posts!.filter((post) => {
    if (searchValue.startsWith("#")) {
      return post.frontmatter.tag.includes(searchValue.slice(1));
    }

    return post.frontmatter.title
      .toLowerCase()
      .includes(searchValue!.toLowerCase());
  });

  if (filteredPosts.length === 0) {
    return <NotFound searchValue={searchValue}></NotFound>;
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-4">
      <div className="my-8">
        <h1 className="font-bold text-h3">
          Search result for{" "}
          <span className="text-primary-200">{searchValue}</span>
        </h1>
      </div>
      <Suspense>
        <BlogLists showFilter={false} firstColumn={3} posts={filteredPosts} />
      </Suspense>
    </div>
  );
}

export default Page;
