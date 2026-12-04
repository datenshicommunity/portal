"use client";
import React, { useState } from "react";
import { DiscussionEmbed } from "disqus-react";
import { FaFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FacebookShareButton, TwitterShareButton } from "react-share";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface DisqusProps {
  title: string;
  slug: string;
  tags: string;
}

const SocialSection: React.FC<DisqusProps> = ({ title, slug, tags }) => {
  // Disqus pulls in third-party trackers, so it only loads when the reader asks for it.
  // Storing the slug resets this when navigating to another post.
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <div className="not-prose">
      <h2 className="text-b1 md:text-h4 mt-6 font-bold">Tags</h2>
      <div className="mt-2 flex flex-wrap gap-3">
        {tags.split(",").map((el) => (
          <Link
            className="text-white/80 hover:text-white px-4 py-1 text-b3 font-bold rounded-full border-2 border-white hover:bg-primary-500 cursor-pointer transition-colors"
            key={el}
            href={"/blog/search?q=%23" + el.trim()}
          >
            #{el.trim()}
          </Link>
        ))}
      </div>
      <div className="mt-6 flex gap-6 items-center">
        <h2 className="text-b1 md:text-h4 font-bold">Share</h2>
        <div className="flex gap-4">
          <div className="h-8 w-8">

          <FacebookShareButton hashtag={"#DatenshiOsu"} url={'https://datenshi.pw/blog/' + slug}>
          <FaFacebook size={32} className="hover:text-fuchsia-600"/>
          </FacebookShareButton>

          </div>
          <div className="h-8 w-8">
          <TwitterShareButton hashtags={["Datenshi", "Osu"]} url={'https://datenshi.pw/blog/' + slug}>
          <FaXTwitter size={32} className="hover:text-fuchsia-600" />
          </TwitterShareButton> 
        
          
          </div>
        </div>
      </div>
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
              Tampilkan komentar
            </Button>
            <p className="text-b3 text-neutral-mid">
              Komentar disediakan oleh Disqus, yang dapat memasang cookie dan pelacak.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialSection;
