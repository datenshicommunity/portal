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
            }, 300); // Duration of the fade-out animation
        } else {
            setCurrentIndex(index);
            setIsModalOpen(true);
            setModalClass('animate-fadeIn');
        }
    };

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            toggleModal();
        }
    };

    const handleNextClick = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    return (
        <div className="flex flex-row gap-4">
            {images.map((image, index) => (
                <div
                    key={index}
                    onClick={() => toggleModal(index)}
                    className="relative overflow-hidden rounded-[16px] w-[608px] h-[321px] cursor-pointer group"
                >
                    <Image
                        src={image.src}
                        alt="moment"
                        fill
                        className="transition-transform duration-300 transform group-hover:scale-105"
                        style={{ objectFit: 'cover' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent to-40% opacity-0 group-hover:opacity-100 transition-opacity duration-300  group-hover:animate-slideUp flex items-end justify-center">
                        <h1 className="text-h1 text-xl py-4">{image.title}</h1>
                    </div>
                </div>
            ))}

            {isModalOpen && (
                <div
                    className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 ${modalClass}`}
                    onClick={handleOverlayClick}
                >
                    <div className="border border-neutral-dark rounded-[20px] flex flex-col justify-center w-[350px] h-auto bg-card p-5">
                        <div className="">
                            <Image
                                src={images[currentIndex].src}
                                className="rounded-[8px] w-[301px] h-[179px] m-auto"
                                alt="moment"
                                width={500}
                                height={500}
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <h1 className="text-b1 font-bold text-center py-2">{images[currentIndex].title}</h1>
                        <p className="text-b2 text-center pb-4">{images[currentIndex].description}</p>
                        <Button className="place-self-end text-b3 font-bold rounded-[12px]" onClick={handleNextClick}>Next</Button>
                    </div>
                </div>
            )}
        </div>
    );
}
