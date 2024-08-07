import Image from "@/components/ui/image";
import Link from "next/link";
import React from "react";
import HeaderImage from "@/components/ui/headerImage";

const Custom404: React.FC = () => {
    return (
        <main className="flex flex-row my-32">
            <HeaderImage className="" />
            <div className="basis-1/12"></div>
            <div className="basis-10/12 flex">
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
                            Blog
                        </Link>
                        <Link href="about" className="text-b2 mt-3 hover:text-primary-200">
                            About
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
            <div className="basis-1/12"></div>
        </main>
    );
};

export default Custom404;
