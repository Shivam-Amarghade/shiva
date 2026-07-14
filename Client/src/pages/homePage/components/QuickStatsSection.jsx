import React from 'react';

const QuickStatsSection = () => {
    const stats = [
        { label: 'Colleges', value: '5+', icon: '🏛️' },
        { label: 'Students', value: '2500+', icon: '👨‍🎓' },
        { label: 'Research Centers', value: '12+', icon: '🔬' },
        { label: 'Acres of Land', value: '10k+', icon: '🌱' },
    ];

    return (
        <section className="relative -mt-16 z-20 max-w-6xl mx-auto px-4 w-full">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {stats.map((stat, idx) => (
                    <div
                        key={idx}
                        data-aos="fade-up"
                        data-aos-delay={idx * 100}
                        className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(22,101,52,0.12)] p-6 text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(22,101,52,0.2)] relative overflow-hidden group border border-[#D1D5DB]"
                    >
                        {/* Top accent bar — Statistics gradient */}
                        <div
                            className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                            style={{ background: 'linear-gradient(90deg, #166534, #10B981, #84CC16, #F59E0B)' }}
                        ></div>

                        {/* Hover glow */}
                        <div className="absolute inset-0 bg-gradient-to-b from-green-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        <div className="relative z-10 pt-2">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {stat.icon}
                            </div>
                            {/* Value — gradient text using brand palette */}
                            <div
                                className="text-3xl font-extrabold text-transparent bg-clip-text mb-1"
                                style={{ backgroundImage: 'linear-gradient(90deg, #166534, #10B981, #84CC16)' }}
                            >
                                {stat.value}
                            </div>
                            {/* Label — Text Secondary */}
                            <div className="text-[#6B7280] font-bold uppercase tracking-wider text-xs md:text-sm mt-2">
                                {stat.label}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default QuickStatsSection;
