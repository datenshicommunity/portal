import { createClient } from "@sanity/client";
import type { Post, PostSummary } from "@/lib/posts";

// Posts are published content, readable without a token. Only server code calls this
// (getStaticProps and the feed/sitemap routes), so visitors never hit the Sanity API.
export const sanity = createClient({
  projectId: "jhakq43z",
  dataset: "production",
  apiVersion: "2025-02-19",
  useCdn: true,
  perspective: "published",
});

// Pages are rebuilt at most this often; the Sanity webhook (/api/revalidate) updates them at once.
export const REVALIDATE_SECONDS = 3600;

const image = `"url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, "assetId": asset._ref, alt`;
const summary = `title, "slug": slug.current, publishedAt, description, author, tags, language, "cover": cover{${image}}`;

export const getPostSummaries = () =>
  sanity.fetch<PostSummary[]>(
    `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){${summary}}`,
  );

export const getPost = (slug: string) =>
  sanity.fetch<Post | null>(
    `*[_type == "post" && slug.current == $slug][0]{${summary}, body[]{..., _type == "image" => {${image}, caption}}}`,
    { slug },
  );
