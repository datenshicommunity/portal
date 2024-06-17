"use client";
import React, { useEffect, useRef } from "react";
import { DiscussionEmbed } from "disqus-react";
import { FaFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FacebookShareButton,  TwitterShareButton } from "react-share";

interface DisqusProps {
  title: string;
  slug: string;
  hastag: string | undefined;

}

const SocialSection: React.FC<DisqusProps> = ({ title, slug, hastag}) => {
  return (
    <>
      <h2 className="text-h2 mt-6 font-bold">Tags</h2>
      <div className="mt-2 flex flex-wrap gap-3">
        {["osu!direct", "search-system", "datenshi"].map((el) => (
          <div
            className="text-white/80 hover:text-white px-4 py-1 text-b3 font-bold rounded-full border-2 border-white hover:bg-primary-500 cursor-pointer transition-colors"
            key={el}
          >
            {el}
          </div>
        ))}
      </div>
      <div className="mt-6 flex gap-6 items-center">
        <h2 className="text-h2 font-bold">Share</h2>
        <div className="flex gap-4">
          <div className="h-8 w-8">
          <FaFacebook size={32}/>

          </div>
          <div className="h-8 w-8">
          <FaXTwitter size={32}/> 
          
          </div>
        </div>
      </div>
      <div className="">
        <h2 className="text-h2 font-bold mb-6 mt-10">Comments</h2>
        <DiscussionEmbed
          shortname="datenshicommunity"
          config={{
            url: "https://datenshidev.netlify.app/blog/" + slug,
            identifier: slug,
            title: title,
          }}
        />
      </div>
    </>
  );
};

export default SocialSection;
