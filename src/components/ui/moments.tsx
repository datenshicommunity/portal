'use client';

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface ModalContent {
    src: string;
    title: string;
    description: string;
}

export default function Moments() {
    const images: ModalContent[] = [
        {
            src: "https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/CommunityImage-1.jpg",
            title: "Datenshi x TACHI MACHI",
            description: "osu! Community Surabaya introducing osu! and Datenshi's Server in TACHI MACHI event by @historia.id and @clairetravelingproject"
        },
        {
            src: "https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/CommunityImage-2.jpg",
            title: "Datenshi Meet & Greet - Lippo Mall Kuta, Bali",
            description: "A small gathering with osu!ers Bali and Datenshi on November 2021. Take place at Lippo Mall Kuta, Bali, we have a lot of fun!"
        }
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [modalClass, setModalClass] = useState('');

    const toggleModal = (index: number = 0) => {
        if (isModalOpen) {
            setModalClass('animate-fadeOut');
            setTimeout(() => {
                setIsModalOpen(false);
                setModalClass('');
            }, 300);
        } else {
            setIsModalOpen(true);
            setModalClass('animate-fadeIn');
            setCurrentIndex(index);
        }
    };

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            toggleModal();
        }
    };

    return (
        <div className="w-full flex flex-col md:flex-row gap-6 md:gap-4 p-4">
            {images.map((image, index) => (
                <div
                    key={index}
                    onClick={() => toggleModal(index)}
                    className="relative overflow-hidden rounded-[16px] w-full max-w-[608px] max-h-[321px] md:h-auto cursor-pointer group"
                    style={{ aspectRatio: '16 / 9' }}
                >
                    <Image
                        src={image.src}
                        alt="moment"
                        fill
                        className="transition-transform duration-300 transform group-hover:scale-105"
                        style={{ objectFit: 'cover' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:animate-slideUp flex items-end justify-center">
                        <h1 className="text-h1 text-xl py-4">{image.title}</h1>
                    </div>
                </div>


            ))}

            {isModalOpen && (
                <div
                    className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 ${modalClass}`}
                    onClick={handleOverlayClick}
                >
                    <div className="border border-neutral-dark rounded-[20px] flex flex-col justify-center w-[888px] h-[639px] bg-card p-5">
                        <div className="relative w-full h-full flex items-center justify-center">
                            <Image
                                src={images[currentIndex].src}
                                className="rounded-[8px] max-w-full max-h-full"
                                alt="moment"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                            <Button className="absolute top-4 right-4 px-4 py-0 rounded-full bg-card bg-opacity-75 text-h3 font-light"
                                onClick={() => toggleModal()}
                            >&times;</Button>
                        </div>
                        <div className="mx-8">
                            <h1 className="text-h4 font-bold text-center py-2">{images[currentIndex].title}</h1>
                            <p className="text-b1 text-center pb-4">{images[currentIndex].description}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
