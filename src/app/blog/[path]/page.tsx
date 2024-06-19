import React, { Suspense } from "react";
import { getAllPosts, getPost } from "@/lib/mdxUtils";
import SocialSection from "@/components/layout/blog/socialSection";
import { notFound } from "next/navigation";
import { MdCalendarMonth } from "react-icons/md";
import HeaderImage from "@/components/ui/headerImage";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts!.map((post) => ({
    path: post.path.replace("%2F", "/").replace(".md", ""),
  }));
}

async function Page({ params }: { params: { path: string } }) {
  const post = await getPost(params.path.replace("%2F", "/"));
  if (!post) {
    return notFound();
  }
  const PostDate = new Date(post.frontmatter.date).toLocaleDateString(
    Intl.NumberFormat().resolvedOptions().locale,
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );
  return (
    <div className="max-w-5xl mx-auto px-8 py-4">
      <HeaderImage src={post.frontmatter.image} />
      <Suspense fallback={<>Loading...</>}>
        <div className="flex flex-col my-3">
          <p className="text-b3">
            <MdCalendarMonth className="inline text-b2 mr-1" />{" "}
            <span>{PostDate}</span> <span>by {post.frontmatter.author}</span>
          </p>
          <h1 className="text-h1 font-bold">{post.frontmatter.title}</h1>
        </div>
        <article className="max-w-full prose prose-zinc prose-invert [&_:is(iframe,img,video)]:rounded-xl [&_:is(iframe,img,video)]:w-full [&_:is(iframe)]:aspect-video [&_:is(iframe,img,video)]:h-full [&_:is(iframe,img,video)]:mb-6">
          {post.content}
        </article>
        <SocialSection title={post.name} slug={post.name} tags={post.frontmatter.tag} />
      </Suspense>
    </div>
  );
}

export default Page;
