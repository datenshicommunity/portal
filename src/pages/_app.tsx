import "../globals.css";
import "@fontsource-variable/exo";
import type { AppProps } from "next/app";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { OGHead } from "@/components/layout/ogHead";

export const Head = {
  title: "Datenshi",
  description: "Bringing Games to Everyone’s Life",
  image: "https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png",
  url: "https://datenshi.pw",
};

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <OGHead title={Head.title} description={Head.description} url={Head.url} image={Head.image} />
      <Navbar />
      <div className="markdown overflow-x-hidden">
        <Component {...pageProps} />
      </div>
      <Footer />
    </div>
  );
}
