"use client";

import NotFound from "./blog/notFound";
import { Suspense } from "react";
import BlogLists from "./blog/blogLists";
import { TPostFrontmatter } from "@/lib/mdxUtils";
import { useSearchParams } from "next/navigation";

const Search = ({ posts }: {
    posts: {
        name: string;
        content: React.ReactElement<any, string | React.JSXElementConstructor<any>>;
        path: string;
        frontmatter: TPostFrontmatter;
    }[]
}) => {
    const param = useSearchParams()
    const searchValue = param.get('q') as string;


    if (!searchValue) {
        return <NotFound searchValue={searchValue}></NotFound>;
    }

    const filteredPosts = posts!.filter((post) => {
        if (searchValue.startsWith("%23")) {
            return post.frontmatter.tag.includes(searchValue.slice(1));
        }

        return post.frontmatter.title
            .toLowerCase()
            .includes(searchValue!.toLowerCase());
    });

    if (filteredPosts.length === 0) {
        return <NotFound searchValue={searchValue}></NotFound>;
    }

    return (
        <div className="max-w-7xl mx-auto px-8 py-4">
            <div className="my-8">
                <h1 className="font-bold text-h3">
                    Search result for{" "}
                    <span className="text-primary-200">{searchValue}</span>
                </h1>
            </div>
            <Suspense>
                <BlogLists showFilter={false} firstColumn={3} posts={filteredPosts} />
            </Suspense>
        </div>
    );
};

export default Search;
