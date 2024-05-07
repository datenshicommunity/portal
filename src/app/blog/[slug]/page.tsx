import React, { Suspense } from "react";
import { getAllPosts, getPost } from "@/lib/mdxUtils";
import SocialSection from "@/components/layout/blog/socialSection";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.name,
  }));
}

async function Page({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) {
    return notFound();
  }
  const PostDate = new Date(post.frontmatter.date).toLocaleDateString(
    Intl.NumberFormat().resolvedOptions().locale,
    {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );
  return (
    <Suspense fallback={<>Loading...</>}>
      <div className="flex flex-col my-6">
        <h1 className="text-4xl font-bold">{post.frontmatter.title}</h1>
        <p className="text-sm">
          <span>{PostDate}</span> <span>by {post.frontmatter.author}</span>
        </p>
      </div>
      <article className="max-w-full prose prose-zinc prose-invert [&_:is(iframe,img,video)]:rounded-xl [&_:is(iframe,img,video)]:w-full [&_:is(iframe)]:aspect-video [&_:is(iframe,img,video)]:h-full [&_:is(iframe,img,video)]:mb-6">
        {post.content}
      </article>
      <SocialSection title={post.name} slug={params.slug} />
    </Suspense>
  );
}

export default Page;
