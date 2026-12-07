import React from "react";
// eslint-disable-next-line @next/next/no-document-import-in-page
import Head from "next/head";
import { SITE_NAME, SITE_URL, TWITTER_HANDLE } from "@/lib/seo";

const OG_LOCALES: Record<string, string> = { en: "en_US", id: "id_ID" };

export const OGHead = ({
  title,
  description,
  url,
  image,
  type = "website",
  lang = "en",
  publishedTime,
  tags,
}: {
  title: string;
  description: string;
  url: string;
  image: string;
  type?: "website" | "article";
  lang?: string;
  publishedTime?: string;
  tags?: string;
}) => {
  // Crawlers need a full address, while post covers are written as site paths.
  const imageUrl = image.startsWith("/") ? `${SITE_URL}${image}` : image;

  return (
    <Head>
      <title key="title">{title}</title>
      <meta key="meta:description" name="description" content={description} />
      <link key="canonical" rel="canonical" href={url} />

      <meta key="og:site_name" property="og:site_name" content={SITE_NAME} />
      <meta key="og:locale" property="og:locale" content={OG_LOCALES[lang] ?? OG_LOCALES.en} />
      <meta key="og:type" property="og:type" content={type} />
      <meta key="og:url" property="og:url" content={url} />
      <meta key="og:title" property="og:title" content={title} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:image" property="og:image" content={imageUrl} />
      {publishedTime && (
        <meta
          key="article:published_time"
          property="article:published_time"
          content={publishedTime}
        />
      )}
      {tags
        ?.split(",")
        .map((tag) => (
          <meta key={`article:tag:${tag.trim()}`} property="article:tag" content={tag.trim()} />
        ))}

      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:site" name="twitter:site" content={TWITTER_HANDLE} />
      <meta key="twitter:title" name="twitter:title" content={title} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      <meta key="twitter:image" name="twitter:image" content={imageUrl} />

      <meta key="color" name="theme-color" content="#141414" />
      <meta key="viewport" name="viewport" content="width=device-width, initial-scale=1" />
      <link key="favicon" rel="icon" href="/favicon.ico" type="image/x-icon" />
    </Head>
  );
};
