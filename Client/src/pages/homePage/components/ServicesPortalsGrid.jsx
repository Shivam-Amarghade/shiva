import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPortalsGrid = () => {
    const cards = [
        {
            title: 'Student Profile Registration',
            desc: 'Register your student profile for the new academic session.',
            path: '/student-registration',
            iconColor: '#166534',
            bgColor: '#DCFCE7',
            iconPath: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z'
        },
        {
            title: 'Registration Receipt',
            desc: 'Download or view your submitted registration receipt.',
            path: '/receipt',
            iconColor: '#126925ff',
            bgColor: '#D1FAE5',
            iconPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
        },
        {
            title: 'Student Login',
            desc: 'Access your student dashboard and academic records.',
            path: '/login',
            iconColor: '#085c07ff',
            bgColor: '#ECFCCB',
            iconPath: 'M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1'
        },
    ];

    return (
        <section className="rounded-3xl py-20 px-6 overflow-hidden relative w-full"
            style={{ background: 'linear-gradient(160deg, #F0FDF4 0%, #ECFCCB 40%, #FFFFFF 100%)' }}>
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-20"
                    style={{ backgroundColor: '#166534' }}></div>
                <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-15 animate-pulse"
                    style={{ backgroundColor: '#84CC16' }}></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16" data-aos="fade-up">
                    {/* Heading — Forest Green on light bg */}
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4 drop-shadow-sm" style={{ color: '#166534' }}>
                        University Portals &amp; Services
                    </h2>
                    {/* Gradient underline accent */}
                    <div className="w-24 h-1 mx-auto rounded mb-4"
                        style={{ background: 'linear-gradient(90deg, #166534, #10B981, #84CC16, #F59E0B)' }}></div>
                    <p className="max-w-2xl mx-auto text-lg font-light" style={{ color: '#6B7280' }}>
                        Access important portals and resources designed for our students, faculty, and the public.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 md:mt-16">
                    {cards.map((card, i) => (
                        <div
                            key={i}
                            data-aos="zoom-in-up"
                            data-aos-delay={i * 150}
                            className="relative group h-full"
                        >
                            {/* Hover Animations (Outer Upper Side - Behind Card) */}
                            {card.title === 'Student Login' ? (
                                <div className="absolute top-8 left-1/2 -translate-x-1/2 flex justify-center items-end gap-3 group-hover:-top-20 transition-all duration-500 ease-out z-0 pointer-events-none">
                                    {/* Security Shield */}
                                    <div className="w-14 h-16 bg-blue-50 rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.1)] border border-blue-200 flex items-center justify-center transform -rotate-[12deg] translate-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                                        <svg className="w-7 h-7 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                    </div>
                                    {/* User Avatar Card */}
                                    <div className="w-16 h-20 bg-white rounded-lg shadow-[0_4px_15px_rgba(0,0,0,0.12)] border border-gray-200 flex flex-col items-center justify-center p-2 transform z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mb-2 shadow-sm">
                                            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div className="w-10 h-1.5 bg-gray-200 rounded-sm mb-1.5"></div>
                                        <div className="w-6 h-1.5 bg-gray-200 rounded-sm"></div>
                                    </div>
                                    {/* Key */}
                                    <div className="w-14 h-16 bg-purple-50 rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.1)] border border-purple-200 flex items-center justify-center transform rotate-[12deg] translate-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                                        <svg className="w-7 h-7 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                        </svg>
                                    </div>
                                </div>
                            ) : (
                                <div className="absolute top-8 left-1/2 -translate-x-1/2 flex justify-center items-end gap-2 group-hover:-top-20 transition-all duration-500 ease-out z-0 pointer-events-none">
                                    {/* Doc 1 (Left) */}
                                    <div className="w-14 h-20 bg-amber-50 rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.1)] border border-amber-200 flex flex-col p-2 pt-2.5 transform -rotate-[15deg] translate-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                                        <div className="w-3/4 h-2 bg-amber-200 rounded-sm mb-2"></div>
                                        <div className="w-full h-1.5 bg-amber-200/60 rounded-sm mb-1.5"></div>
                                        <div className="w-4/5 h-1.5 bg-amber-200/60 rounded-sm mb-1.5"></div>
                                        <div className="w-full h-1.5 bg-amber-200/60 rounded-sm mb-1.5"></div>
                                        <div className="mt-auto w-4 h-4 bg-amber-400 rounded-full self-end"></div>
                                    </div>
                                    {/* Doc 2 (Center) */}
                                    <div className="w-16 h-24 bg-white rounded-lg shadow-[0_4px_15px_rgba(0,0,0,0.12)] border border-gray-200 flex flex-col p-2.5 transform z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                                        <div className="flex items-center gap-1.5 mb-2.5">
                                            <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                                            <div className="w-full h-2 bg-green-100 rounded-sm"></div>
                                        </div>
                                        <div className="w-full h-1.5 bg-gray-200 rounded-sm mb-1.5"></div>
                                        <div className="w-5/6 h-1.5 bg-gray-200 rounded-sm mb-1.5"></div>
                                        <div className="w-full h-1.5 bg-gray-200 rounded-sm mb-1.5"></div>
                                        <div className="w-2/3 h-1.5 bg-gray-200 rounded-sm mb-1.5"></div>
                                        <div className="mt-auto flex gap-1.5 justify-end">
                                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                                        </div>
                                    </div>
                                    {/* Doc 3 (Right) */}
                                    <div className="w-14 h-20 bg-green-50 rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.1)] border border-green-200 flex flex-col p-2 pt-2.5 transform rotate-[15deg] translate-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                                        <div className="w-full h-2 bg-green-200 rounded-sm mb-2"></div>
                                        <div className="w-full h-1.5 bg-green-200/60 rounded-sm mb-1.5"></div>
                                        <div className="w-5/6 h-1.5 bg-green-200/60 rounded-sm mb-1.5"></div>
                                        <div className="w-full h-1.5 bg-green-200/60 rounded-sm mb-1.5"></div>
                                        <div className="mt-auto flex justify-between items-end w-full">
                                            <div className="w-5 h-1.5 bg-green-300 rounded-sm"></div>
                                            <div className="w-3.5 h-3.5 bg-green-500 rounded-md"></div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <Link
                                to={card.path}
                                className="block rounded-3xl p-8 bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-500 hover:shadow-[0_20px_40px_rgba(22,101,52,0.12)] hover:border-green-200 hover:-translate-y-1 cursor-pointer relative z-10 h-full overflow-hidden"
                            >
                                {/* A subtle background gradient blob inside the card on hover */}
                                <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br from-green-100/60 to-green-50/0 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                                {/* Top accent line */}
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-600 via-green-400 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                {/* Icon and Title Layout */}
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex items-start justify-between mb-6">
                                        <div
                                            className="p-3.5 rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-sm"
                                            style={{ backgroundColor: card.bgColor, color: card.iconColor }}
                                        >
                                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={card.iconPath}></path>
                                            </svg>
                                        </div>
                                        
                                        {/* A small decorative arrow in the top right */}
                                        <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-green-50 group-hover:text-green-600 group-hover:border-green-100 transition-all duration-300">
                                            <svg className="w-5 h-5 transform group-hover:translate-x-0.5 -rotate-45 group-hover:rotate-0 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </div>
                                    </div>

                                    <h3 className="text-xl md:text-2xl font-bold mb-3 text-gray-800 group-hover:text-green-800 transition-colors duration-300 tracking-tight">
                                        {card.title}
                                    </h3>
                                    
                                    <p className="text-gray-500 text-base leading-relaxed mb-8 group-hover:text-gray-600 transition-colors duration-300">
                                        {card.desc}
                                    </p>

                                    <div className="mt-auto">
                                        <div className="inline-flex items-center text-sm font-semibold tracking-wide" style={{ color: card.iconColor }}>
                                            <span className="relative overflow-hidden h-5 inline-block">
                                                <span className="flex flex-col transition-transform duration-300 group-hover:-translate-y-5">
                                                    <span className="h-5 flex items-center">Open Portal</span>
                                                    <span className="h-5 flex items-center text-green-700">Open Portal</span>
                                                </span>
                                            </span>
                                            <div className="ml-2 w-4 h-0.5 bg-current transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesPortalsGrid;
