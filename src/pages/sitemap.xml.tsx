import type { GetServerSideProps } from "next";
import { getPostSummaries } from "@/lib/sanity";
import { SITE_URL } from "@/lib/seo";

// Public pages worth indexing; blog posts come from Sanity, so new posts appear without a deploy.
const PAGES = [
  "",
  "/play",
  "/blog",
  "/community",
  "/about",
  "/contact",
  "/careers",
  "/terms-of-service",
  "/privacy-policy",
];

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const posts = await getPostSummaries();
  const entries = [
    ...PAGES.map((page) => `  <url><loc>${SITE_URL}${page}</loc></url>`),
    ...posts.map(
      (post) =>
        `  <url><loc>${escapeXml(`${SITE_URL}/blog/${encodeURIComponent(post.slug)}`)}</loc><lastmod>${post.publishedAt.slice(0, 10)}</lastmod></url>`,
    ),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
  ].join("\n");

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  // The CDN keeps it for an hour, so crawlers do not reach Sanity on every request.
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.end(xml);
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
