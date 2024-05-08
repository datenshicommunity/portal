"use client";
import { Button } from "@/components/ui/button";
import type { TPostFrontmatter } from "@/lib/mdxUtils";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function BlogLists({
  posts,
}: {
  posts: {
    name: string;
    category: string;
    content: React.ReactElement<any, string | React.JSXElementConstructor<any>>;
    frontmatter: TPostFrontmatter;
  }[];
}) {
  const [category, setCategory] = React.useState("all");
  const filteredPosts = posts.filter(
    (post) => category === "all" || post.category === category,
  );
  return (
    <>
      <div className="flex justify-center gap-2 mb-10">
        <Button
          onClick={() => setCategory("all")}
          variant={category === "all" ? "default" : "ghost"}
          size="sm"
        >
          ALL
        </Button>
        <Button
          onClick={() => setCategory("osu")}
          variant={category === "osu" ? "default" : "ghost"}
          size="sm"
        >
          OSU!
        </Button>
        <Button
          onClick={() => setCategory("minecraft")}
          variant={category === "minecraft" ? "default" : "ghost"}
          size="sm"
        >
          MINECRAFT
        </Button>
        <Button
          onClick={() => setCategory("other")}
          variant={category === "other" ? "default" : "ghost"}
          size="sm"
        >
          OTHER
        </Button>
      </div>
      <div className="grid grid-cols-12 gap-4">
        {filteredPosts.map((post, e) => (
          <div key={post.name} className={e > 1 ? "col-span-4" : "col-span-6"}>
            <Link href={`/blog/${post.name}`}>
              <div className="flex flex-col gap-2 mb-10 group">
                <div className="rounded-xl overflow-hidden">
                  <Image
                    className="aspect-[16/10] object-cover group-hover:scale-110 transition-transform"
                    alt={post.name}
                    src={post.frontmatter.image}
                    width={e > 1 ? 400 : 600}
                    height={240}
                  />
                </div>
                <div>
                  <p className="text-b2">
                    {new Date(post.frontmatter.date).toLocaleDateString(
                      Intl.NumberFormat().resolvedOptions().locale,
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                    <span className="ml-2 text-primary-200">
                      {post.frontmatter.category.toLocaleUpperCase()}
                    </span>
                  </p>
                  <p className="text-h4 font-bold">{post.frontmatter.title}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}

export default BlogLists;
