import { Button } from "@/components/ui/button";
import Image from "@/components/ui/image";
import CardBenefit from "@/components/ui/cardBenefit";
import { MdOutlineEmojiEvents, MdOutlineGroup, MdOutlineSportsEsports } from "react-icons/md";
import { FaDiscord } from "react-icons/fa6";
import BlogLists from "@/components/layout/blog/blogLists";
import Posts from "@/lib/MDXfm.json";
import Link from "next/link";
import HeaderImage from "@/components/ui/headerImage";

const features = [
  { title: "Three ways to play", text: "Vanilla, Relax and ScoreV2, each with its own leaderboards." },
  { title: "Leaderboards", text: "Compete on global, country and beatmap rankings." },
  { title: "Free osu!direct", text: "Download beatmaps from inside the game at no cost." },
  { title: "Multiplayer", text: "Create rooms and play matches with friends." },
  { title: "Spectating", text: "Watch other players in real time." },
  { title: "Ranking requests", text: "Submit beatmaps you want to see ranked." },
];

export default function Home() {
  return (
    <main>
      <section className="h-screen relative">
        <HeaderImage className="!top-0" />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-4 relative z-10 text-center">
          <Image
            alt="Logo"
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
            width={160}
            height={160}
          />
          <h1 className="text-h2 font-bold whitespace-nowrap leading-tight text-wrap md:text-h0">
            Bringing Games to <br className="md:hidden" />Everyone’s Life
          </h1>
          <p className="text-b1">An osu! private server with Vanilla, Relax and ScoreV2 leaderboards</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg">
              <Link href="/play">Play now</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/discord">Join our Discord</Link>
            </Button>
          </div>
        </div>
      </section>
      <section>
        <div className="relative max-w-7xl px-8 mx-auto h-full flex flex-col items-center gap-8 py-16">
          <Image
            alt=""
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/float-section2-l.png"
            width={240}
            height={280}
            className="absolute -left-40 -top-4 pointer-events-none"
          />
          <Image
            alt=""
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/float-section2-r.png"
            width={240}
            height={280}
            className="absolute -right-28 -top-4 pointer-events-none"
          />
          <h1 className="text-h3 font-bold text-center md:text-left md:text-h1">Community for a better experience</h1>
          <div className="grid grid-cols-1 gap-6 w-full md:grid-cols-3 md:gap-4">
            <CardBenefit>
              <MdOutlineSportsEsports size={72} />
              <h1 className="text-h4 font-bold leading-none md:text-h2">Game on</h1>
              <p className="text-b2 font-light">Enjoy your game with Datenshi</p>
            </CardBenefit>
            <CardBenefit>
              <MdOutlineGroup size={72} />
              <h1 className="text-h4 font-bold leading-none md:text-h2">Befriend</h1>
              <p className="text-b2 font-light">Make friends through the community</p>
            </CardBenefit>
            <CardBenefit>
              <MdOutlineEmojiEvents size={72} />
              <h1 className="text-h4 font-bold leading-none md:text-h2">Compete</h1>
              <p className="text-b2 font-light">Join and compete in the events!</p>
            </CardBenefit>
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-7xl px-8 mx-auto flex flex-col items-center gap-8 py-16">
          <h2 className="text-h3 font-bold text-center md:text-h1">Why play on Datenshi</h2>
          <div className="grid grid-cols-1 gap-4 w-full md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="bg-card rounded-2xl p-6">
                <h3 className="text-h4 font-bold mb-2">{feature.title}</h3>
                <p className="text-b2">{feature.text}</p>
              </div>
            ))}
          </div>
          <Button asChild size="lg">
            <Link href="/play">How to join</Link>
          </Button>
        </div>
      </section>
      <section>
        <div className="relative max-w-7xl px-8 mx-auto h-full grid grid-cols-1 items-center gap-5 py-16 md:grid-cols-2 md:gap-24">
          <Image
            alt=""
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/float-section3-l.png"
            width={500}
            height={530}
            className="absolute -left-44 -top-10 pointer-events-none"
          />
          <Image
            alt=""
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/float-section3-r.png"
            width={440}
            height={530}
            className="absolute -top-10 -right-32 pointer-events-none"
          />
          <div className="flex flex-col gap-2 justify-center items-center">
            <h1 className="text-h3 font-bold text-center text-wrap md:text-h1">Explore the Community</h1>
            <p className="text-b1 text-center">
              Wondering about the community? Check out our activities to know us better!
            </p>
          </div>
          <Image
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/community.png"
            alt=""
            className="mx-auto"
            width={500}
            height={500}
          />
        </div>
      </section>
      <section>
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col items-center gap-8 py-16">
          <div className="flex flex-col items-center">
            <h1 className="text-h3 font-bold text-center mb-5 md:text-left md:text-h1">Check out our news update!</h1>
            <p className="text-b1">Don’t miss the beat and our news!</p>
          </div>
          <BlogLists
            posts={Posts}
            firstColumn={3}
            limit={3}
            infiniteScroll={false}
            showTag={true}
          />
          <Button asChild size="lg" variant="outline">
            <Link href={`/blog`}>See more posts</Link>
          </Button>
        </div>
      </section>
      <section className="relative py-10 md:h-[20rem]">
        <Image
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/bg-section5.png"
          alt=""
          fill
          objectFit="cover"
          className="-z-10 opacity-10"
        />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-6">
          <h1 className="text-h3 font-bold whitespace-nowrap leading-tight text-wrap text-center md:text-h1">
            Join the fun with Datenshi!
          </h1>
          <Link href={"/discord"}>
          <Button size="lg"><FaDiscord size={24} className="mr-5" />I&apos;m ready</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
