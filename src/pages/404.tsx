import Image from "@/components/ui/image";
import Link from "next/link";
import React from "react";
import HeaderImage from "@/components/ui/headerImage";
import { Button } from "@/components/ui/button";

const Custom404: React.FC = () => {
    return (
        <main className="max-w-7xl min-h-screen mx-auto flex flex-col md:flex-row justify-center">
            <HeaderImage className="!top-0" />
            <div className="grow flex flex-col md:flex-row mx-[24px] md:mx-[100px] my-[160px] md:my-[80px]">
                <div className="basis-full md:basis-1/2 flex flex-col place-content-center gap-12">
                    <div className="flex flex-col">
                        <p className="text-h4 md:text-h1 font-bold">Poof! The page is gone</p>
                        <p className="text-b1 mt-4">
                            Seems like Yohane can&rsquo;t find the page you&rsquo;re looking for...
                        </p>
                    </div>
                    <div className="flex-col hidden md:flex">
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
                    </div>
                </div>
                <div className="flex grow justify-center items-center">
                    <Image
                        src="/static/images/yohane-nyasar.gif"
                        height={445}
                        width={445}
                        className="max-w-full max-h-full object-contain"
                        alt="yohane nyasar"
                        unoptimized
                    />
                </div>
            </div>
        </main>
    );
};

export default Custom404;
