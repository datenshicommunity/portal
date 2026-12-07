import React from "react";
import Head from "next/head";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

interface PostSchemaProps {
  title: string;
  description: string;
  date: string;
  author: string;
  image: string;
  url: string;
  lang: string;
  tags: string;
}

// BlogPosting and breadcrumb data, so search engines read the post as a dated article inside the blog.
function PostSchema({ title, description, date, author, image, url, lang, tags }: PostSchemaProps) {
  const imageUrl = image.startsWith("/") ? `${SITE_URL}${image}` : image;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: title,
        description,
        image: imageUrl,
        datePublished: date,
        inLanguage: lang,
        keywords: tags,
        url,
        mainEntityOfPage: url,
        author: { "@type": "Person", name: author },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <Head>
      <script
        key="post-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
    </Head>
  );
}

export default PostSchema;
