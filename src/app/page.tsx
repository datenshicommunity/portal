import Card from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import CardBenefit from "@/components/ui/cardBenefit";
import {
  MdOutlineEmojiEvents,
  MdOutlineGroup,
  MdOutlineSportsEsports,
} from "react-icons/md";

export default async function Home() {
  return (
    <main className="">
      <section className="h-[40rem] relative">
        <Image
          alt="Background"
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png"
          fill
          className="opacity-15 object-cover"
          quality={50}
        />
        <span className="bg-gradient-to-t from-background to-transparent z-10 absolute w-full h-full left-0 top-0" />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-4 relative z-10">
          <Image
            alt="Logo"
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
            width={160}
            height={160}
          />
          <h1 className="text-h0 font-bold whitespace-nowrap leading-tight">
            Bringing Games to Everyone’s Life
          </h1>
          <p className="text-b1">
            Indonesian gaming community for a wonderful gaming experience{" "}
          </p>
          <Button size="lg">Join our discord</Button>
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
          <h1 className="text-h1 font-bold">
            Community for a better experience
          </h1>
          <div className="grid grid-cols-3 gap-4 w-full">
            <CardBenefit>
              <MdOutlineSportsEsports size={72} />
              <h1 className="text-h2 font-bold leading-none">Game on</h1>
              <p className="text-b2 font-light">
                Enjoy your game with Datenshi
              </p>
            </CardBenefit>
            <CardBenefit>
              <MdOutlineGroup size={72} />
              <h1 className="text-h2 font-bold leading-none">Befriend</h1>
              <p className="text-b2 font-light">
                Make friends through the community
              </p>
            </CardBenefit>
            <CardBenefit>
              <MdOutlineEmojiEvents size={72} />
              <h1 className="text-h2 font-bold leading-none">Compete</h1>
              <p className="text-b2 font-light">
                Join and compete in the events!
              </p>
            </CardBenefit>
          </div>
        </div>
      </section>
      <section>
        <div className="relative max-w-7xl px-8 mx-auto h-full grid grid-cols-2 items-center gap-8 py-16">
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
            <h1 className="text-h1 font-bold">Explore the Community</h1>
            <p className="text-b1 text-center">
              Wondering about the community? Check out our activities to know us
              better!
            </p>
            <Button size="lg" className="mt-4">
              Explore Community
            </Button>
          </div>
          <Image
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/community.png"
            alt=""
            width={500}
            height={500}
          />
        </div>
      </section>
      <section>
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col items-center gap-8 py-16">
          <div className="flex flex-col items-center">
            <h1 className="text-h1 font-bold">Check out our news update!</h1>
            <p className="text-b1">Don’t miss the beat and our news!</p>
          </div>
          <div className="flex gap-2">
            <Button>OSU!</Button>
            <Button>Events</Button>
            <Button>Blogs</Button>
          </div>
          <div className="grid grid-cols-3 gap-4 w-full">
            <Card
              date={new Date()}
              title="Datenshi 2nd Anniversary Map Voting"
              description="2nd Anniversary Event"
              tags={["anniversary", "osu", "standard", "knockout", "polls"]}
              type="event"
            />
            <Card
              date={new Date()}
              title="Datenshi 2nd Anniversary Map Voting"
              description="2nd Anniversary Event"
              tags={["anniversary", "osu", "standard", "knockout", "polls"]}
            />
            <Card
              date={new Date()}
              title="Datenshi 2nd Anniversary Map Voting"
              description="2nd Anniversary Event"
              tags={["anniversary", "osu", "standard", "knockout", "polls"]}
            />
          </div>
          <Button size="lg" variant="outline">
            See more posts
          </Button>
        </div>
      </section>
      <section className="relative h-[20rem]">
        <Image
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/bg-section5.png"
          alt=""
          fill
          objectFit="cover"
          className="-z-10 opacity-40"
        />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-6">
          <h1 className="text-h1 font-bold whitespace-nowrap leading-tight">
            Join the fun with Datenshi!
          </h1>
          <Button size="lg">I&apos;m ready</Button>
        </div>
      </section>
    </main>
  );
}
