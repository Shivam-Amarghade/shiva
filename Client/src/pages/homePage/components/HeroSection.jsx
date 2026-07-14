import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../../../assets/images/Cover-Images_qvKSJe75C.webp';

const HeroSection = () => {
    const text = "Rajmata Vijayaraje Scindia Krishi Vishwa Vidyalaya";
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, index));
            index++;
            if (index > text.length) {
                clearInterval(interval);
            }
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <section
            className="relative w-full h-[600px] flex items-center justify-center bg-cover bg-center overflow-hidden rounded-3xl shadow-2xl border border-white/20"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* Hero Banner Overlay — linear-gradient(135deg, rgba(22,101,52,0.95), rgba(16,185,129,0.85)) */}
            <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.60), rgba(0,0,0,0.35))' }}
            ></div>

            {/* Subtle leaf-pattern decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #84CC16, transparent)' }}></div>
                <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #84CC16, transparent)' }}></div>
            </div>

            {/* Bottom depth fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#166534] via-transparent to-transparent opacity-40"></div>

            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                {/* Accent text in CTA Golden Amber */}
                <span className="text-[#F59E0B] font-bold tracking-widest uppercase text-sm mb-4 block"
                    data-aos="fade-down" data-aos-duration="1000">
                    🌿 Welcome to the Future of Agriculture
                </span>

                <h1 data-aos="fade-up" data-aos-duration="1000"
                    className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg tracking-tight font-sans">
                    {displayedText}
                    {/* Accent cursor in Lime Green */}
                    <span className="animate-pulse inline-block w-[3px] h-8 md:h-12 bg-[#84CC16] ml-2 align-middle"></span>
                </h1>

                <p data-aos="fade-up" data-aos-delay="300"
                    className="text-lg md:text-2xl text-green-100 mb-10 font-light drop-shadow-md max-w-2xl mx-auto">
                    Empowering Agriculture through Innovation, Education, and Research
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="zoom-in" data-aos-delay="600">
                    {/* Secondary ghost button */}
                    <Link to="/Result"
                        className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-semibold rounded-full transition transform hover:-translate-y-1 shadow-lg text-lg">
                        View Results
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
