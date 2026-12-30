import React, { useState, useEffect } from 'react';
import { MdArrowUpward } from "react-icons/md";

function BackToTopButton() {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.scrollY > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    return (
        <div>
            <button
                aria-label="Back to top"
                tabIndex={isVisible ? 0 : -1}
                onClick={scrollToTop}
                className={`fixed z-10 drop-shadow bottom-8 right-8 bg-primary-500 text-white py-4 px-6 rounded-full shadow-lg hover:bg-secondary-400 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
                <MdArrowUpward/>
            </button>
        </div>
    );
}

export default BackToTopButton;
