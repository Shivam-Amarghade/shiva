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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cards.map((card, i) => (
                        <Link
                            to={card.path}
                            key={i}
                            data-aos="zoom-in-up"
                            data-aos-delay={i * 150}
                            className="block rounded-3xl p-8 bg-white backdrop-blur-xl border border-[#D1D5DB] shadow-lg transition-all duration-500 hover:shadow-[0_10px_40px_rgba(22,101,52,0.18)] cursor-pointer relative overflow-hidden group"
                        >
                            {/* Hover gradient tint */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-green-50/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {/* Top accent line */}
                            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                                style={{ background: 'linear-gradient(90deg, #166534, #1b6d3cff, #1a5b23ff)' }}></div>

                            {/* Icon Badge */}
                            <div
                                className="absolute top-6 right-6 p-4 rounded-2xl z-10 transition-all duration-500 shadow-sm group-hover:shadow-md group-hover:scale-110"
                                style={{ backgroundColor: card.bgColor, color: card.iconColor }}
                            >
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                    style={{ color: card.iconColor }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={card.iconPath}></path>
                                </svg>
                            </div>

                            <div className="relative z-10 mt-14">
                                {/* Title */}
                                <h3 className="text-2xl font-bold mb-3 pr-8"
                                    style={{ color: card.iconColor }}>
                                    {card.title}
                                </h3>
                                {/* Description */}
                                <p className="text-[#6B7280] text-lg leading-relaxed group-hover:text-[#1F2937] transition-colors duration-500">
                                    {card.desc}
                                </p>

                                <div className="mt-8 flex items-center font-bold opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                                    style={{ color: card.iconColor }}>
                                    <span>Access Portal</span>
                                    <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-500"
                                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesPortalsGrid;
