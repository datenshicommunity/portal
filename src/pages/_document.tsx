import { Html, Head, Main, NextScript, type DocumentProps } from "next/document";
import Posts from "@/lib/MDXfm.json";

// The site is in English, but each blog post carries the language it was written in.
const postLang = new Map(Posts.map((post) => [`/blog/${post.slug}`, post.lang]));

export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  return (
    <Html lang={postLang.get(__NEXT_DATA__.page) ?? "en"}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
