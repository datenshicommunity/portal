import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Google Search Console ownership; removing it drops the verification */}
        <meta name="google-site-verification" content="ZqERWbDsPkHsIVVjaJMyfDFFC62iI8CqtG0VgfxsWAs" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
