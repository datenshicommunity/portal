"use client";
import { Button } from "@/components/ui/button";
import type { TPostFrontmatter } from "@/lib/mdxUtils";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function BlogLists({
  posts,
  showFilter = true,
  firstColumn = 2,
}: {
  showFilter?: boolean;
  firstColumn?: number;
  posts: {
    name: string;
    path: string;
    content: React.ReactElement<any, string | React.JSXElementConstructor<any>>;
    frontmatter: TPostFrontmatter;
  }[];
}) {
  const [category, setCategory] = React.useState("all");
  const filteredPosts = posts
    .filter(
      (post) => category === "all" || post.frontmatter.category === category,
    )
    .sort((a, b) => (+a.frontmatter.date < +b.frontmatter.date ? 1 : -1));
  return (
    <>
      {showFilter && (
        <div className="flex justify-center gap-2 mb-10">
          <>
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
          </>
        </div>
      )}
      <div className="grid grid-cols-12 gap-4">
        {filteredPosts.map((post, index) => (
          <div
            key={post.name}
            className={
              index > 1 ? "col-span-4" : `col-span-${12 / firstColumn}`
            }
          >
            <Link href={`/blog/${post.frontmatter.category}-${post.name}`}>
              <div className="flex flex-col gap-2 mb-10 group">
                <div className="rounded-xl overflow-hidden">
                  <Image
                    className="aspect-[16/10] object-cover group-hover:scale-110 transition-transform duration-300 ease-out"
                    alt={post.name}
                    src={post.frontmatter.image}
                    width={index > 1 ? 400 : 600}
                    height={index > 1 ? 250 : 375}
                  />
                </div>
                <div>
                  <p className="text-b2">
                    {post.frontmatter.date.toLocaleDateString(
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
