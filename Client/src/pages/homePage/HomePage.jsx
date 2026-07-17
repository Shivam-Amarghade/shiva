import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from './components/HeroSection';
import QuickStatsSection from './components/QuickStatsSection';
import AboutMissionSection from './components/AboutMissionSection';
import ServicesPortalsGrid from './components/ServicesPortalsGrid';
import ContactUs from './components/ContactUs';
import floatingLogo from '../../assets/images/floatingLogo.png';

const HomePage = () => {
    const [isAtBottom, setIsAtBottom] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const sections = Array.from(document.querySelectorAll('section'));
            if (sections.length === 0) return;
            const currentScroll = window.scrollY + 150;
            const nextSection = sections.find(section => section.offsetTop > currentScroll);
            setIsAtBottom(!nextSection);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial check
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNextSection = () => {
        const sections = Array.from(document.querySelectorAll('section'));
        if (sections.length === 0) return;

        // currentScroll with a slight buffer so we don't accidentally detect the current section
        const currentScroll = window.scrollY + 150;

        // Find the first section that starts below our current scroll position
        const nextSection = sections.find(section => section.offsetTop > currentScroll);

        if (nextSection) {
            window.scrollTo({
                top: nextSection.offsetTop - 20, // 20px offset for the fixed header
                behavior: 'smooth'
            });
        } else {
            // We reached the bottom/last section, scroll back to the top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans relative">
            <HeroSection />
            <ServicesPortalsGrid />
            <AboutMissionSection />
            <ContactUs />

            {/* Floating Next Section Button */}
            <div className="fixed bottom-[85px] right-[30px] z-[100] group flex flex-col items-center cursor-pointer" onClick={handleNextSection}>


                <div className="relative">
                    {/* Blinking Background Effect */}
                    <div className="absolute inset-0 bg-amber-500 rounded-full animate-ping opacity-50"></div>

                    <button
                        className="relative w-16 h-16 overflow-visible group-hover:scale-110 transition-transform duration-300 flex items-center justify-center cursor-pointer"
                        title={isAtBottom ? "Go to top" : "Go to next section"}
                    >
                        <img src={floatingLogo} alt="Next Section" className="w-full h-full object-contain drop-shadow-xl opacity-90 group-hover:opacity-100 transition-opacity duration-300 relative z-10" />

                    </button>
                </div>

                {/* Floating Arrow Icon (Below the button) */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center justify-center transition-transform duration-300 group-hover:translate-y-2 z-10 pointer-events-none drop-shadow-lg">
                    {isAtBottom ? (
                        <svg className="w-7 h-7 text-amber-900 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 11l7-7 7 7M5 19l7-7 7 7" />
                        </svg>
                    ) : (
                        <svg className="w-7 h-7 text-amber-900 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 13l-7 7-7-7M19 5l-7 7-7-7" />
                        </svg>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HomePage;
