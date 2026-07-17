import React from 'react';
import img1 from '../../../../public/assets/img1.png';
import img2 from '../../../../public/assets/img2.png';
import img3 from '../../../../public/assets/img3.png';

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
                    {/* Left — Image Collage */}
                    <div className="relative w-full h-auto md:h-[500px] lg:h-[650px] flex items-center justify-center py-10 md:py-0" data-aos="fade-right" data-aos-duration="900">
                        {/* Background Decorative Shapes */}
                        <div className="absolute top-[5%] md:top-[10%] -left-[2%] md:-left-[5%] w-[80%] md:w-[70%] h-[40%] md:h-[80%] rounded-[30px] md:rounded-[40px] opacity-90"
                             style={{ backgroundColor: '#0f172a', transform: 'rotate(-4deg)' }}></div>
                        <div className="absolute top-[40%] md:top-[15%] -right-[2%] md:-right-[5%] w-[70%] md:w-[60%] h-[40%] md:h-[70%] rounded-[30px] md:rounded-[40px] opacity-90"
                             style={{ backgroundColor: '#fbbf24', transform: 'rotate(6deg)' }}></div>
                        <div className="absolute bottom-[5%] right-[5%] md:right-[10%] w-[50%] md:w-[40%] h-[20%] md:h-[30%] rounded-[24px] md:rounded-[32px] opacity-90"
                             style={{ backgroundColor: '#1e3a8a', transform: 'rotate(-3deg)' }}></div>

                        {/* Images Container */}
                        <div className="relative w-full md:h-full flex flex-col md:block items-center justify-center gap-6 px-4 md:px-0">
                            {/* Image 1 (Main Image) */}
                            <div className="relative md:absolute w-full md:w-[68%] aspect-[4/5] md:aspect-auto md:h-[75%] md:left-0 md:top-1/2 md:-translate-y-1/2 
                                            rounded-[32px] overflow-hidden border-[6px] md:border-[8px] border-white shadow-[0_20px_40px_rgba(0,0,0,0.15)] 
                                            transition-all duration-300 hover:-translate-y-[6px] hover:scale-[1.02] 
                                            md:-rotate-[4deg] z-30 hover:z-50">
                                <img src={img3} alt="Crop Research" className="w-full h-full object-cover" />
                            </div>

                            {/* Image 2 (Top Right) */}
                            <div className="relative md:absolute w-full md:w-[48%] aspect-square md:aspect-auto md:h-[50%] md:right-0 md:top-[5%] 
                                            rounded-[28px] overflow-hidden border-[6px] border-white shadow-[0_15px_30px_rgba(0,0,0,0.12)] 
                                            transition-all duration-300 hover:-translate-y-[6px] hover:scale-[1.02] 
                                            md:rotate-[3deg] z-10 hover:z-50">
                                <img src={img2} alt="Smart Farming Technology" className="w-full h-full object-cover" />
                            </div>

                            {/* Image 3 (Bottom Right) */}
                            <div className="relative md:absolute w-full md:w-[52%] aspect-video md:aspect-auto md:h-[42%] md:-right-4 md:bottom-[8%] 
                                            rounded-[28px] overflow-hidden border-[6px] border-white shadow-[0_15px_30px_rgba(0,0,0,0.15)] 
                                            transition-all duration-300 hover:-translate-y-[6px] hover:scale-[1.02] 
                                            md:-rotate-[2deg] z-20 hover:z-50">
                                <img src={img1} alt="Agriculture Students" className="w-full h-full object-cover" />
                            </div>
                        </div>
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
