import { Html, Head, Main, NextScript, type DocumentProps } from "next/document";

// The site is in English, but each blog post carries the language it was written in.
export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  const lang = __NEXT_DATA__.props?.pageProps?.post?.language;
  return (
    <Html lang={lang === "id" ? "id" : "en"}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
