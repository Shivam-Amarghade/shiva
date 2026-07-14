import React from 'react';
import aboutImg from '../../../../public/assets/agri_research.png';

const features = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
        ),
        title: 'World-class Research',
        desc: 'Cutting-edge laboratories and research facilities advancing agricultural science.',
        color: '#166534',
        bg: '#DCFCE7',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        title: 'Academic Excellence',
        desc: 'Comprehensive programs in agriculture, horticulture, and allied sciences.',
        color: '#10B981',
        bg: '#D1FAE5',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: 'Community Connect',
        desc: 'Strong ties with farmers, industry, and government for impactful outreach.',
        color: '#84CC16',
        bg: '#ECFCCB',
    },
];

const AboutMissionSection = () => {
    return (
        <section className="relative py-24 px-6 overflow-hidden" style={{ backgroundColor: '#F8FAFC' }}>
            {/* Subtle decorative background blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.06]"
                    style={{ backgroundColor: '#166534' }}></div>
                <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.06]"
                    style={{ backgroundColor: '#10B981' }}></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <span className="text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
                        style={{ color: '#166534', backgroundColor: '#DCFCE7', letterSpacing: '0.15em' }}>
                        About RVSKVV
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold mt-4 mb-4" style={{ color: '#1F2937' }}>
                        Cultivating the{' '}
                        <span className="text-transparent bg-clip-text"
                            style={{ backgroundImage: 'linear-gradient(90deg, #166534, #10B981, #84CC16)' }}>
                            Future of Agriculture
                        </span>
                    </h2>
                    <div className="w-24 h-1 mx-auto rounded"
                        style={{ background: 'linear-gradient(90deg, #166534, #10B981, #84CC16, #F59E0B)' }}></div>
                </div>

                {/* Main Content Grid */}
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Left — Image */}
                    <div className="relative" data-aos="fade-right" data-aos-duration="900">
                        <div className="relative rounded-3xl overflow-hidden">
                            <img
                                src={aboutImg}
                                alt="RVSKVV Agriculture Research"
                                className="w-full h-[460px] object-cover"
                            />
                            {/* Gradient overlay */}
                            <div className="absolute inset-0"
                                style={{ background: 'linear-gradient(135deg, rgba(22,101,52,0.5), rgba(16,185,129,0.3))' }}>
                            </div>
                            {/* Floating badge */}
                            <div className="absolute bottom-6 left-6 bg-white rounded-2xl px-5 py-3 shadow-xl flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                    style={{ background: 'linear-gradient(135deg, #166534, #10B981)' }}>
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold" style={{ color: '#6B7280' }}>Established</p>
                                    <p className="text-sm font-extrabold" style={{ color: '#1F2937' }}>Since 2008</p>
                                </div>
                            </div>
                        </div>

                        {/* Decorative ring */}
                        <div className="absolute -top-5 -left-5 w-24 h-24 rounded-full border-4 opacity-20"
                            style={{ borderColor: '#F59E0B' }}></div>
                        <div className="absolute -bottom-5 -right-5 w-16 h-16 rounded-full border-4 opacity-20"
                            style={{ borderColor: '#84CC16' }}></div>
                    </div>

                    {/* Right — Content */}
                    <div className="space-y-8" data-aos="fade-left" data-aos-duration="900">
                        <p className="text-lg leading-relaxed" style={{ color: '#6B7280' }}>
                            Established with a vision to revolutionize the agricultural landscape, RVSKVV is a premier institution dedicated to imparting quality education, advancing cutting-edge research, and ensuring effective extension services for the farming community of Madhya Pradesh and beyond.
                        </p>

                        {/* Feature cards */}
                        <div className="space-y-4">
                            {features.map((f, i) => (
                                <div
                                    key={i}
                                    data-aos="fade-up"
                                    data-aos-delay={i * 100}
                                    className="flex items-start gap-4 p-4 rounded-2xl border transition-all duration-300 hover:shadow-md group"
                                    style={{ backgroundColor: '#FFFFFF', borderColor: '#D1D5DB' }}
                                >
                                    {/* Icon */}
                                    <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                        style={{ backgroundColor: f.bg, color: f.color }}>
                                        {f.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-base mb-1" style={{ color: f.color }}>
                                            {f.title}
                                        </h4>
                                        <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>
                                            {f.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <a href="/about"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_15px_rgba(22,101,52,0.3)] hover:shadow-[0_8px_25px_rgba(22,101,52,0.4)]"
                            style={{ background: 'linear-gradient(90deg, #166534, #10B981)' }}>
                            Learn More About Us
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMissionSection;
