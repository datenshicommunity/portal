import "../globals.css";
import "@fontsource-variable/exo";
import type { AppProps } from "next/app";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import type { Metadata } from "next";
import { OGHead } from "@/components/layout/ogHead";
import { useRouter } from "next/router";

export const Head = {
  title: "Datenshi",
  description: "Bringing Games to Everyone’s Life",
  image: "https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png",
  url: "https://datenshi.pw",
};

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const isErrorPage = router.pathname === "/404" || router.pathname === "/500";

  return (
    <>
      <OGHead title={Head.title} description={Head.description} url={Head.url} image={Head.image} />
      {!isErrorPage && <Navbar />}
      <div className="markdown">
        <Component {...pageProps} />
      </div>
      {!isErrorPage && <Footer />}
    </>
  );
}
