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
                    title: "Community Match 1",
                    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus quaerat cumque magnam ab praesentium laborum nulla quod."
                })}
                className="border rounded-[16px] w-[608px] h-[321px]"
                alt="moment"
                height={200}
                width={200}
            />
            <Image
                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/CommunityImage-2.jpg"
                onClick={() => toggleModal({
                    src: "https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/CommunityImage-2.jpg",
                    title: "Community Match 2",
                    description: "Another description for the second image."
                })}
                className="border rounded-[16px] w-[608px] h-[321px]"
                alt="moment"
                height={200}
                width={200}
            />

            {isModalOpen && modalContent && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75"
                    onClick={handleOverlayClick}
                >
                    <div className="border border-2 border-neutral-dark rounded-[20px] p-10 flex flex-col justify-center w-3/6 bg-card">
                        <Image
                            src={modalContent.src}
                            className="rounded-[16px] w-[608px] h-[321px] m-auto"
                            alt="moment"
                            width={310}
                            height={179}
                        />
                        <h1 className="text-h1 text-center py-3">{modalContent.title}</h1>
                        <p className="text-center pb-4">{modalContent.description}</p>
                        <Link className="place-self-end" href={"#"}><Button>Next</Button></Link>
                    </div>
                </div>
            )}
        </div>
    )
}
