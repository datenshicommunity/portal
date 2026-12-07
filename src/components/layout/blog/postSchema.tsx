import React from "react";
import Head from "next/head";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import type { PostSummary } from "@/lib/posts";

// BlogPosting and breadcrumb data, so search engines read the post as a dated article inside the blog.
function PostSchema({ post, url }: { post: PostSummary; url: string }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: post.cover.url,
        datePublished: post.publishedAt,
        inLanguage: post.language,
        keywords: post.tags.join(", "),
        url,
        mainEntityOfPage: url,
        author: { "@type": "Person", name: post.author },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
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
