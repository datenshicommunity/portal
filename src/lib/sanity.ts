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

// The CDN can still hold the old version for a few seconds after a publish, and the webhook
// arrives about a second after it. Webhook-triggered rebuilds therefore read the live API.
const live = sanity.withConfig({ useCdn: false });
const client = (fresh: boolean) => (fresh ? live : sanity);

// True when getStaticProps runs because of the webhook (/api/revalidate).
export const isOnDemand = (context: { revalidateReason?: string }) =>
  context.revalidateReason === "on-demand";

// Pages are rebuilt at most this often; the Sanity webhook (/api/revalidate) updates them at once.
export const REVALIDATE_SECONDS = 3600;

const image = `"url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, "assetId": asset._ref, alt`;
const summary = `title, "slug": slug.current, publishedAt, description, author, tags, language, "cover": cover{${image}}`;

export const getPostSummaries = (fresh = false) =>
  client(fresh).fetch<PostSummary[]>(
    `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){${summary}}`,
  );

export const getPost = (slug: string, fresh = false) =>
  client(fresh).fetch<Post | null>(
    `*[_type == "post" && slug.current == $slug][0]{${summary}, body[]{..., _type == "image" => {${image}, caption}}}`,
    { slug },
  );
