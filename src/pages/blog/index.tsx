import React from "react";
import BlogLists from "@/components/layout/blog/blogLists";
import PageHero from "@/components/ui/pageHero";
import type { GetStaticProps } from "next";
import { getPostSummaries, isOnDemand, REVALIDATE_SECONDS } from "@/lib/sanity";
import type { PostSummary } from "@/lib/posts";

function Index({ posts }: { posts: PostSummary[] }) {
  return (
    <main>
      <PageHero
        title="News & Events"
        subtitle="Updates, PP changes, events and announcements from the Datenshi osu! private server."
      />
      <div className="relative mx-auto max-w-[1360px] px-6 pb-24 pt-6 md:px-14">
        <BlogLists posts={posts} />
      </div>
    </main>
  );
}

export default Index;

export const getStaticProps: GetStaticProps<{ posts: PostSummary[] }> = async (context) => ({
  props: { posts: await getPostSummaries(isOnDemand(context)) },
  revalidate: REVALIDATE_SECONDS,
});
