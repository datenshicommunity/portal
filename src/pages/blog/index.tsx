import React from "react";
import Posts from "@/lib/MDXfm.json";
import BlogLists from "@/components/layout/blog/blogLists";
import HeaderImage from "@/components/ui/headerImage";

function Index() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-4">
      <HeaderImage />
      <div className="my-16">
        <h1 className="text-center font-bold text-h0">News & Events</h1>
        <p className="text-center text-b1">
          Updates, PP changes, events and announcements from the Datenshi osu! private server.
        </p>
      </div>
      <BlogLists posts={Posts} />
    </main>
  );
}

export default Index;
