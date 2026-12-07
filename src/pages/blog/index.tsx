import React from "react";
import BlogLists from "@/components/layout/blog/blogLists";
import HeaderImage from "@/components/ui/headerImage";
import type { GetStaticProps } from "next";
import { getPostSummaries, isOnDemand, REVALIDATE_SECONDS } from "@/lib/sanity";
import type { PostSummary } from "@/lib/posts";

function Index({ posts }: { posts: PostSummary[] }) {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-4">
      <HeaderImage />
      <div className="my-16">
        <h1 className="text-center font-bold text-h0">News & Events</h1>
        <p className="text-center text-b1">
          Updates, PP changes, events and announcements from the Datenshi osu! private server.
        </p>
      </div>
      <BlogLists posts={posts} />
    </main>
  );
}

export default Index;

export const getStaticProps: GetStaticProps<{ posts: PostSummary[] }> = async (context) => ({
  props: { posts: await getPostSummaries(isOnDemand(context)) },
  revalidate: REVALIDATE_SECONDS,
});
