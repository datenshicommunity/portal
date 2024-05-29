import React, { Suspense } from "react";
import { getAllPosts } from "@/lib/mdxUtils";
import BlogLists from "@/components/layout/blog/blogLists";
import HeaderImage from "@/components/ui/headerImage";

async function Page() {
  const posts = await getAllPosts();
  return (
    <div className="max-w-7xl mx-auto px-8 py-4">
      <HeaderImage />
      <div className="my-16">
        <h1 className="text-center font-bold text-h0">Blog</h1>
        <p className="text-center text-b1">
          Discover our blog collections here!
        </p>
      </div>
      <Suspense>
        <BlogLists posts={posts!} />
      </Suspense>
    </div>
  );
}

export default Page;
