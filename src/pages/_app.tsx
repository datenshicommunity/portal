import "../globals.css";
import "@fontsource-variable/exo";
import type { AppProps } from "next/app";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import type { Metadata } from "next";
import { OGHead } from "@/components/layout/ogHead";

export const Head = {
  title: "Datenshi",
  description: "Bringing Games to Everyone’s Life",
  image: "https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png",
  url: "https://datenshi.pw",
};

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <OGHead title={Head.title} description={Head.description} url={Head.url} image={Head.image} />
      <Navbar />
      <div className="markdown">
        <Component {...pageProps} />
      </div>
      <Footer />
    </>
  );
}
