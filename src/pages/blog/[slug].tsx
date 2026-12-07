import React from "react";
import type { GetStaticPaths, GetStaticProps } from "next";
import { OGHead } from "@/components/layout/ogHead";
import PostHeader from "@/components/layout/blog/postHeader";
import PostSchema from "@/components/layout/blog/postSchema";
import PostBody from "@/components/layout/blog/postBody";
import RelatedPosts from "@/components/layout/blog/relatedPosts";
import SocialSection from "@/components/layout/blog/socialSection";
import { SITE_URL } from "@/lib/seo";
import { getPost, getPostSummaries, isOnDemand, REVALIDATE_SECONDS } from "@/lib/sanity";
import { findRelated, type Post, type PostSummary } from "@/lib/posts";
import { renderMath } from "@/lib/renderMath";

interface Props {
  post: Post;
  related: PostSummary[];
}

// Rendered straight into the layout's `.markdown` wrapper: the post styles key off `.post-header`.
export default function BlogPost({ post, related }: Props) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  // Hide the header cover when the article body already shows the same image.
  const hideCover = post.body.some(
    (block) =>
      block._type === "image" && (block as { assetId?: string }).assetId === post.cover.assetId,
  );

  return (
    <>
      <OGHead
        title={`${post.title} | Datenshi`}
        description={post.description}
        image={post.cover.url}
        url={url}
        type="article"
        lang={post.language}
        publishedTime={post.publishedAt}
        tags={post.tags}
      />
      <PostSchema post={post} url={url} />
      <PostHeader post={post} hideCover={hideCover} />
      <PostBody body={post.body} />
      <RelatedPosts posts={related} />
      <SocialSection title={post.title} slug={post.slug} />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPostSummaries();
  // Posts published after the build are rendered on their first visit.
  return { paths: posts.map((post) => ({ params: { slug: post.slug } })), fallback: "blocking" };
};

export const getStaticProps: GetStaticProps<Props, { slug: string }> = async (context) => {
  const fresh = isOnDemand(context);
  const [post, posts] = await Promise.all([
    getPost(context.params!.slug, fresh),
    getPostSummaries(fresh),
  ]);
  if (!post) return { notFound: true, revalidate: REVALIDATE_SECONDS };
  return {
    props: { post: { ...post, body: renderMath(post.body) }, related: findRelated(post, posts) },
    revalidate: REVALIDATE_SECONDS,
  };
};
