import React from "react";
import { getAllPosts } from "@/lib/getPosts";
import Link from "next/link";

async function Page() {
  const posts = await getAllPosts();
  return (
    <div className="">
      <div>
        <h1>Blog</h1>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {posts.map((post) => (
          <div key={post.name}>
            <Link href={`/blog/${post.name}`}>
              <img alt={post.name} src={post.frontmatter.image} />
              <p>{post.frontmatter.title}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Page;
