"use client";
import React, { useEffect, useRef } from "react";
import { DiscussionEmbed } from "disqus-react";

interface DisqusProps {
  title: string;
  slug: string;
}

const SocialSection: React.FC<DisqusProps> = ({ title, slug }) => {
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
          <div className="h-10 w-10 bg-white"></div>
          <div className="h-10 w-10 bg-white"></div>
        </div>
      </div>
      <div className="">
        <h2 className="text-h2 font-bold mb-6 mt-10">Comments</h2>
        <DiscussionEmbed
          shortname="floemizu"
          config={{
            url: "https://floemizu.verce.app/blog/" + slug,
            identifier: slug,
            title: title,
          }}
        />
      </div>
    </>
  );
};

export default SocialSection;
