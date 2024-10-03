import HeaderImage from "@/components/ui/headerImage";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MdOutlineSportsEsports } from "react-icons/md";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import Moments from "@/components/ui/moments";
import { FaDiscord } from "react-icons/fa6";

export default function Community() {
    return (
        <main className="grow">
            <HeaderImage className="!top-0" />
            <div className="max-w-7xl mx-auto flex flex-col">
                {/* Title */}
                <section className="flex flex-col justify-center items-center text-center gap-5 my-16">
                    <h1 className="text-h3 md:text-h0 font-bold">Inside Datenshi</h1>
                    <p className="text-b2 md:text-b1">Discover what is inside our community! </p>
                    <Link href={"/discord"}>
                        <Button size="lg">Discover Datenshi</Button>
                    </Link>
                </section>
                {/* Community */}
                <section className="grid grow-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col items-center gap-12 my-16">
                        <h1 className="text-h4 md:text-h2 font-bold leading-none">Main Community</h1>
                        <div className="relative h-[180px] w-[180px] mx-auto">
                            <Image
                                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
                                alt="Datenshi Logo"
                                fill
                            ></Image>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-12 my-16">
                        <h1 className="text-h4 md:text-h2 font-bold leading-none">Sub-Community</h1>
                        <div className="relative h-[180px] w-[180px] mx-auto">
                            <Image
                                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/datenshi-minecraft-500.png"
                                alt="Datenshi Logo"
                                fill
                            ></Image>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-12 my-16">
                        <h1 className="text-h4 md:text-h2 font-bold leading-none">Coming Soon</h1>
                        <div className="bg-gradient-radial from-[#660093] via-[#660093] to-[#8D30B9] flex flex-col items-center justify-center h-[180px] w-[180px] border border-[#D682EA] rounded-[140px] mx-auto">
                            <MdOutlineSportsEsports size={72} />
                            <div className="flex gap-3 mt-4 bouncing">
                                <span className="size-3 bg-white rounded-full"></span>
                                <span className="size-3 bg-white rounded-full"></span>
                                <span className="size-3 bg-white rounded-full"></span>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Moments */}
                <section className="flex flex-col items-center my-16 text-center">
                    <h1 className="text-h4 md:text-h1 font-bold py-3">Moments in Datenshi</h1>
                    <Moments />
                </section>
                {/* Youtube */}
                <section className="flex flex-col md:flex-row my-16 gap-4 md:gap-0">
                    <div className="basis-1/2 place-content-center text-center">
                        <h1 className="text-h4 md:text-h1 font-bold">Curious with our game play?</h1>
                        <h4 className="text-b2 md:text-h4">Check out our videos on YouTube!</h4>
                        <Link href={"/youtube"}>
                            <Button size="lg" className="mt-8">
                                Go to YouTube
                            </Button>
                        </Link>
                    </div>
                    <div className="basis-1/2 place-content-center">
                        <div className="relative w-full max-w-[608px] max-h-[321px] md:h-auto p-4"
                        style={{ aspectRatio: '16 / 9' }}>
                            <iframe
                                src="https://www.youtube.com/embed/8snOfti9dsQ"
                                className="size-full overflow-hidden rounded-[16px]"
                            ></iframe>
                        </div>
                    </div>

                </section>
            </div>
            {/* Discord */}
            <section className="relative md:mt-16 py-16 md:py-24">
                <Image
                    src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/bg-section5.png"
                    alt=""
                    fill
                    objectFit="cover"
                    className="-z-10 opacity-10"
                />
                <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-6">
                    <h1 className="text-h4 md:text-h1 font-bold text-wrap leading-tight">Ready to Game On?</h1>
                    <Link href={"/discord"}>
                        <Button size="lg">
                            <FaDiscord size={20} className="mr-2" />
                            I&apos;m ready
                        </Button>
                    </Link>
                </div>
            </section>
        </main>
    );
}