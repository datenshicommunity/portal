import type { GetServerSideProps } from "next";
import { getPostSummaries } from "@/lib/sanity";
import { SITE_URL } from "@/lib/seo";

// RSS 2.0 feed. yuki (osu.datenshi.pw) reads it for the home page news, so keep the
// item fields (title, link, description, pubDate) stable.
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const posts = await getPostSummaries();
  const items = posts.map((post) => {
    const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
    return [
      "    <item>",
      `      <title>${cdata(post.title)}</title>`,
      `      <description>${cdata(post.description)}</description>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      ...post.tags.map((tag) => `      <category>${cdata(tag)}</category>`),
      `      <dc:creator>${cdata(post.author)}</dc:creator>`,
      `      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>`,
      "    </item>",
    ].join("\n");
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${cdata("DATENSHI")}</title>`,
    `    <description>${cdata("News, events and announcements from Datenshi, the osu! private server from Indonesia.")}</description>`,
    `    <link>${SITE_URL}/</link>`,
    `    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>`,
    `    <lastBuildDate>${new Date(posts[0]?.publishedAt ?? Date.now()).toUTCString()}</lastBuildDate>`,
    ...items,
    "  </channel>",
    "</rss>",
  ].join("\n");

  res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
  // Ten minutes at the CDN: new posts reach feed readers and yuki quickly without hitting Sanity per request.
  res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
  res.end(xml);
  return { props: {} };
};

export default function Feed() {
  return null;
}
