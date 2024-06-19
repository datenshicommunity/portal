import React, { Suspense } from "react";
import { getAllPosts } from "@/lib/mdxUtils";
import Search from "@/components/layout/search";

async function Page() {
  const posts = await getAllPosts();
  return (
    <Suspense>
      <Search posts={posts} />
    </Suspense>
  )
}

export default Page;
