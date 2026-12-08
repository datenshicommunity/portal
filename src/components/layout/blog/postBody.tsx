import React from "react";
import Image from "next/image";
import { sanityLoader } from "@/lib/sanityImage";
import Link from "next/link";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import { SITE_URL } from "@/lib/seo";

interface BodyImage {
  url?: string;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
}

interface Embed {
  url: string;
  title?: string;
}

interface Table {
  // cellsHtml is set by renderMath when a row holds $...$ formulas.
  rows?: { _key: string; cells?: string[]; cellsHtml?: string[] }[];
}

const Cell = ({ as: Tag, text, html }: { as: "th" | "td"; text: string; html?: string }) =>
  html ? <Tag dangerouslySetInnerHTML={{ __html: html }} /> : <Tag>{text}</Tag>;

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: BodyImage }) =>
      value.url && value.width && value.height ? (
        <figure>
          <Image
            loader={sanityLoader}
            src={value.url}
            alt={value.alt ?? ""}
            width={value.width}
            height={value.height}
            sizes="(max-width: 768px) 100vw, 768px"
          />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      ) : null,
    // KaTeX HTML rendered on the server by renderMath.
    math: ({ value }: { value: { html?: string } }) =>
      value.html ? (
        <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: value.html }} />
      ) : null,
    embed: ({ value }: { value: Embed }) => (
      <iframe
        src={value.url}
        title={value.title ?? "Embedded content"}
        loading="lazy"
        allowFullScreen
      />
    ),
    // Tables come from Markdown, where the first row is always the header.
    table: ({ value }: { value: Table }) => {
      const [head, ...rows] = value.rows ?? [];
      if (!head) return null;
      return (
        <table>
          <thead>
            <tr>
              {head.cells?.map((cell, i) => (
                <Cell key={i} as="th" text={cell} html={head.cellsHtml?.[i]} />
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row._key}>
                {row.cells?.map((cell, i) => (
                  <Cell key={i} as="td" text={cell} html={row.cellsHtml?.[i]} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    },
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "";
      const internal = href.startsWith("/") || href.startsWith(SITE_URL);
      return internal ? (
        <Link href={href.slice(href.startsWith(SITE_URL) ? SITE_URL.length : 0) || "/"}>
          {children}
        </Link>
      ) : (
        <a href={href}>{children}</a>
      );
    },
  },
};

const PostBody = ({ body }: { body: PortableTextBlock[] }) => (
  <PortableText value={body} components={components} />
);

export default PostBody;
