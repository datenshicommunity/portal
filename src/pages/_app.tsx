import "../globals.css";
import "@fontsource-variable/exo";
import type { AppProps } from "next/app";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Head from "next/head";
import { useRouter } from "next/router";
import { pageSeo, SITE_URL } from "@/lib/seo";
import { OGHead } from "@/components/layout/ogHead";

const OG_IMAGE = "https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Datenshi",
  legalName: "PT Datenshi Games Indonesia",
  url: SITE_URL,
  logo: "https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png",
  sameAs: [
    "https://www.facebook.com/datenshigamesid",
    "https://x.com/datenshi_org",
    "https://www.youtube.com/@datenshicommunity",
    "https://github.com/datenshicommunity",
  ],
};

export default function App({ Component, pageProps }: AppProps) {
  const { pathname } = useRouter();
  const seo = pageSeo(pathname);

  return (
    <>
      <OGHead title={seo.title} description={seo.description} url={seo.url} image={OG_IMAGE} />
      <Head>
        {seo.noindex && <meta key="robots" name="robots" content="noindex" />}
        <link key="rss" rel="alternate" type="application/rss+xml" title="Datenshi" href="/feed.xml" />
        <script
          key="organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </Head>
      <Navbar />
      <div className="markdown">
        <Component {...pageProps} />
      </div>
      <Footer />
    </>
  );
}
