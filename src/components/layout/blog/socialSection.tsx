"use client";
import React, { useState } from "react";
import { DiscussionEmbed } from "disqus-react";
import ShareButtons from "@/components/layout/blog/shareButtons";
import { SITE_URL } from "@/lib/seo";
import { Button } from "@/components/ui/button";

interface DisqusProps {
  title: string;
  slug: string;
}

const SocialSection: React.FC<DisqusProps> = ({ title, slug }) => {
  // Disqus pulls in third-party trackers, so it only loads when the reader asks for it.
  // Storing the slug resets this when navigating to another post.
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <div className="not-prose">
      <ShareButtons title={title} url={`${SITE_URL}/blog/${slug}`} />
      <div className="">
        <h2 className="text-b1 md:text-h4 font-bold mb-6 mt-10">Comments</h2>
        {openSlug === slug ? (
          <DiscussionEmbed
            shortname="datenshicommunity"
            config={{
              url: "https://datenshi.pw/blog/" + slug,
              identifier: slug,
              title: title,
            }}
          />
        ) : (
          <div className="flex flex-col items-start gap-2">
            <Button variant="outline" onClick={() => setOpenSlug(slug)}>
              Show comments
            </Button>
            <p className="text-b3 text-neutral-mid">
              Comments are provided by Disqus, which may set cookies and trackers.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialSection;
