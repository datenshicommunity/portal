import "../globals.css";
import "@fontsource-variable/exo-2";
import type { AppProps } from "next/app";
import Sky from "@/components/sky/sky";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Head from "next/head";
import { useRouter } from "next/router";
import { DEFAULT_OG_IMAGE, pageSeo, SITE_NAME, SITE_URL } from "@/lib/seo";
import { OGHead } from "@/components/layout/ogHead";

// Pages to read, not to look at.
const CALM = ["/blog/[slug]", "/blog/search", "/privacy-policy", "/terms-of-service"];

const siteSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "PT Datenshi Games Indonesia",
      url: SITE_URL,
      logo: "https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png",
      email: "contact@datenshi.pw",
      sameAs: [
        "https://www.facebook.com/datenshigamesid",
        "https://x.com/datenshi_org",
        "https://www.youtube.com/@datenshicommunity",
        "https://twitch.tv/datenshicommunity",
        "https://www.linkedin.com/company/datenshi-games-id",
        "https://github.com/datenshicommunity",
      ],
    },
    {
      // Gives search results the site name instead of the bare domain.
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ["Datenshi osu! Server", "datenshi.pw"],
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
});

export default function App({ Component, pageProps }: AppProps) {
  const { pathname } = useRouter();
  const seo = pageSeo(pathname);

  return (
    <>
      <OGHead
        title={seo.title}
        description={seo.description}
        url={seo.url}
        image={DEFAULT_OG_IMAGE}
      />
      <Head>
        {seo.noindex && <meta key="robots" name="robots" content="noindex" />}
        <link
          key="rss"
          rel="alternate"
          type="application/rss+xml"
          title="Datenshi"
          href="/feed.xml"
        />
        <script
          key="site-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: siteSchema }}
        />
      </Head>
      <Sky calm={CALM.includes(pathname)} />
      <Navbar />
      <div className="markdown">
        <Component {...pageProps} />
      </div>
      <Footer />
    </>
  );
}
