import React from 'react';
import { Link } from 'react-router-dom';

const AnnouncementsTicker = () => {
    const announcements = [
        "Admission 2024-25 applications are open",
        "UG Result 2023-24 Declared",
        "KVK Training Program Schedule"
    ];

    return (
        <div className="flex flex-col md:flex-row items-center w-full max-w-7xl mx-auto my-6 bg-white rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.05)] overflow-hidden border border-gray-100">
            {/* Title Badge */}
            <div className="bg-[#1E3A8A] text-white px-6 md:px-10 py-3 flex items-center gap-3 shrink-0 rounded-l-full rounded-r-3xl w-full md:w-auto justify-center md:justify-start relative z-10" style={{ clipPath: 'polygon(0 0, 95% 0, 100% 100%, 0% 100%)' }}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
                <span className="font-bold tracking-wide uppercase text-sm">Announcements</span>
            </div>

            {/* Scrolling/Static Content */}
            <div className="flex-grow flex items-center overflow-x-auto no-scrollbar py-3 px-4 md:px-6 whitespace-nowrap">
                <div className="flex items-center gap-8 md:gap-12 w-full animate-marquee md:animate-none">
                    {announcements.map((text, i) => (
                        <div key={i} className="flex items-center gap-3 shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A]"></span>
                            <span className="text-gray-700 text-sm font-semibold">{text}</span>
                            <span className="bg-[#FBBF24] text-[#1E3A8A] text-[10px] font-bold px-2 py-0.5 rounded-sm">New</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* View All */}
            <Link to="/announcements" className="hidden md:flex shrink-0 px-6 py-3 items-center gap-1.5 text-[#1E3A8A] font-bold text-sm hover:text-[#EC4899] transition bg-gray-50 border-l border-gray-100">
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </Link>
        </div>
    );
};

export default AnnouncementsTicker;
