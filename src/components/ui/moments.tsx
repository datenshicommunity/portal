'use client';

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface ModalContent {
    src: string;
    title: string;
    description: string;
}

export default function Moments() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState<ModalContent | null>(null);

    const toggleModal = (content: ModalContent | null = null) => {
        setIsModalOpen(!isModalOpen);
        if (content) {
            setModalContent(content);
        }
    };

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            setIsModalOpen(false);
        }
    };

    return (
        <div className="flex flex-row gap-4">
            <Image
                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/CommunityImage-1.jpg"
                onClick={() => toggleModal({
                    src: "https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/CommunityImage-1.jpg",
                    title: "Datenshi x TACHI MACHI",
                    description: "osu! Community Surabaya introducing osu! and Datenshi's Server in TACHI MACHI event by @historia.id and @clairetravelingproject"
                })}
                className="border rounded-[16px] w-[608px] h-[321px] text-b3"
                alt="moment"
                height={1100}
                width={1100}
            />
            <Image
                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/CommunityImage-2.jpg"
                onClick={() => toggleModal({
                    src: "https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/CommunityImage-2.jpg",
                    title: "Datenshi Meet & Greet - Lippo Mall Kuta, Bali",
                    description: "A small gathering with osu!ers Bali and Datenshi on November 2021. Take place at Lippo Mall Kuta, Bali, we have a lot of fun!"
                })}
                className="border rounded-[16px] w-[608px] h-[321px] text-b3"
                alt="moment"
                height={1100}
                width={1100}
            />

            {isModalOpen && modalContent && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75"
                    onClick={handleOverlayClick}
                >
                    <div className="border-2 border-neutral-dark rounded-[20px] p-10 flex flex-col justify-center w-[350px] h-[437px] bg-card">
                        <Image
                            src={modalContent.src}
                            className="rounded-[16px] w-[301px] h-[179px] m-auto"
                            alt="moment"
                            width={1100}
                            height={1100}
                        />
                        <h1 className="text-b2 text-center py-2">{modalContent.title}</h1>
                        <p className="text-center pb-4">{modalContent.description}</p>
                        <Link className="place-self-end" href={"#"}><Button>Next</Button></Link>
                    </div>
                </div>
            )}
        </div>
    )
}
