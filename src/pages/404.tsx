import Image from "@/components/ui/image";
import Link from "next/link";
import React from "react";
import HeaderImage from "@/components/ui/headerImage";

const Custom404: React.FC = () => {
    return (
        <main className="max-w-7xl h-screen mx-auto flex flex-row justify-center">
            <HeaderImage className="!top-0" />
            <div className="grow flex flex-row mx-[100px] my-[80px]">
                <div className="basis-1/2 flex flex-col place-content-center gap-12">
                    <div className="flex flex-col">
                        <div className="items-center flex gap-3 mb-8">
                            <Image
                                alt="Logo"
                                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
                                width={30}
                                height={30}
                            />
                            <h4 className="text-h4 font-bold">DATENSHI</h4>
                        </div>
                        <p className="text-h1 font-bold">Poof! The page is gone</p>
                        <p className="text-b1 mt-4">
                            Seems like Yohane can&rsquo;t find the page you&rsquo;re looking for...
                        </p>
                    </div>
                    <div className="flex flex-col">
                        <h4 className="text-h4 font-bold">Some other pages to visit</h4>
                        <Link href="home" className="text-b2 mt-4 hover:text-primary-200">
                            Home
                        </Link>
                        <Link href="community" className="text-b2 mt-3 hover:text-primary-200">
                            Community
                        </Link>
                        <Link href="blog" className="text-b2 mt-3 hover:text-primary-200">
                            Blogs
                        </Link>
                        <Link href="#" className="text-b2 mt-3 hover:text-primary-200">
                            Random Article 1
                        </Link>
                        <Link href="#" className="text-b2 mt-3 hover:text-primary-200">
                            Random Article 2
                        </Link>
                    </div>
                </div>
                <div className="basis-1/2 place-content-center">
                    <Image
                        src="/static/images/yohane-nyasar.gif"
                        height={445}
                        width={445}
                        className="m-auto"
                        alt="yohane nyasar"
                    />
                </div>
            </div>
        </main>
    );
};

export default Custom404;
