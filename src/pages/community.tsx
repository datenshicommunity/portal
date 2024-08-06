import { Button } from "@/components/ui/button";
import Image from "next/image";
import CardBenefit from "@/components/ui/cardBenefit";
import { MdOutlineSportsEsports } from "react-icons/md";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import BlogLists from "@/components/layout/blog/blogLists";
import Posts from "@/lib/MDXfm.json";
import Link from "next/link";
import { FaDiscord } from "react-icons/fa";
import Moments from "@/components/ui/moments";

export default function Community() {
  return (
    <main>
      <section className="h-[40rem] relative">
        <Image
          alt="Background"
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png"
          fill
          className="opacity-15 object-cover"
          quality={50}
        />
        <span className="bg-gradient-to-t from-background to-transparent z-10 absolute w-full h-full left-0 top-0" />
        <div className="max-w-7xl px-8 mx-auto flex flex-col justify-center items-center gap-5 relative z-10 py-[70px]">
          <h1 className="text-h0 font-bold whitespace-nowrap leading-tight">Inside Datenshi</h1>
          <p className="text-b1">Discover what is inside our community! </p>
          <a href="/discord">
            <Button size="lg">Discover Datenshi</Button>
          </a>
        </div>
        <div className="relative max-w-7xl px-8 mx-auto h-full flex flex-col items-center gap-8 py-16 z-10">
          <div className="grid grid-cols-3 gap-4 w-full">
            <div className="flex items-center gap-3 flex-col">
              <h1 className="text-h2 font-bold leading-none">Main Community</h1>
              <Image
                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
                alt="Datenshi Logo"
                width={180}
                height={180}
                className="mt-10"
              ></Image>
            </div>
            <div className="flex items-center gap-3 flex-col">
              <h1 className="text-h2 font-bold leading-none">Sub-Community</h1>
              <Image
                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/datenshi-minecraft.png"
                alt="Datenshi Logo"
                width={250}
                height={250}
                className="mt-2"
              ></Image>
            </div>
            <div className="flex items-center flex-col">
              <h1 className="text-h2 font-bold leading-none">Coming Soon</h1>
              <div className="bg-gradient-radial from-[#660093] via-[#660093] to-[#8D30B9] flex flex-col items-center justify-center h-[180px] w-[180px] border border-[#D682EA] rounded-[140px] mt-10">
                <MdOutlineSportsEsports size={72} />
                <HiOutlineDotsHorizontal size={72} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col items-center gap-8 py-16 mt-20">
          <div className="flex flex-col items-center">
            <h1 className="text-h1 font-bold py-3">Moments in Datenshi</h1>
            <div className="flex flex-row gap-4">

              {/* TODO / Modal*/}
              {/* <div className="border rounded-[16px] w-[608px] h-[321px]"></div>
              <div className="border rounded-[16px] w-[608px] h-[321px]"></div> */}
              <Moments />
              
            </div>
          </div>
        </div>
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col items-center gap-8">
          <div className="flex flex-col items-center">
            <div className="flex flex-row gap-4">
              <div className="w-[608px] h-[258px] flex items-center justify-center flex-col">
                <h1 className="text-[49px] font-bold text-center">Curious with our game play?</h1>
                <h1 className="text-{25px}">Check out our videos on YouTube!</h1>
                <a href="/youtube">
                <Button size="lg" className="mt-8">
              Go to YouTube
                </Button>
                </a>
              </div>
              <div className="border rounded-[16px] w-[608px] h-[321px]">
                <iframe
                  src="https://www.youtube.com/embed/8snOfti9dsQ"
                  className="size-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative h-[20rem]">
        <Image
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/bg-section5.png"
          alt=""
          fill
          objectFit="cover"
          className="-z-10 opacity-10"
        />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-6 mt-14">
          <h1 className="text-h1 font-bold whitespace-nowrap leading-tight">Ready to Game On?</h1>
          <a href="/discord">
            <Button size="lg">
              <FaDiscord size={20} className="mr-2" />
              I&apos;m ready
            </Button>
          </a>
        </div>
      </section>
    </main>
  );
}
