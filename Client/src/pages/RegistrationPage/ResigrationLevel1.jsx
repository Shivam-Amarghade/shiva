import React, { useState, useEffect, useRef } from 'react';

/* ── Floating particle ── */
const Particle = ({ style }) => (
    <div className="absolute rounded-full pointer-events-none" style={style} />
);

const RegistrationLevel1 = () => {
    const [formData, setFormData] = useState({ college: '', rollNo: '' });
    const [particles, setParticles] = useState([]);
    const containerRef = useRef(null);

    /* Generate particles once on mount */
    useEffect(() => {
        const colors = ['#166534', '#10B981', '#84CC16', '#D1FAE5', '#6EE7B7'];
        const generated = Array.from({ length: 22 }, (_, i) => ({
            id: i,
            width: Math.random() * 18 + 6,
            height: Math.random() * 18 + 6,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.25 + 0.08,
            background: colors[Math.floor(Math.random() * colors.length)],
            animationDuration: `${Math.random() * 12 + 8}s`,
            animationDelay: `${Math.random() * 6}s`,
        }));
        setParticles(generated);
    }, []);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Registration Level 1 Data:', formData);
    };

    return (
        <>
            {/* ── Keyframe animations injected via a <style> tag ── */}
            <style>{`
                @keyframes floatUp {
                    0%   { transform: translateY(0px) scale(1); opacity: 0.15; }
                    50%  { transform: translateY(-40px) scale(1.15); opacity: 0.3; }
                    100% { transform: translateY(0px) scale(1); opacity: 0.15; }
                }
                @keyframes orb1 {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33%       { transform: translate(60px, -80px) scale(1.1); }
                    66%       { transform: translate(-40px, 60px) scale(0.95); }
                }
                @keyframes orb2 {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33%       { transform: translate(-70px, 50px) scale(1.08); }
                    66%       { transform: translate(50px, -60px) scale(0.92); }
                }
                @keyframes orb3 {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    50%       { transform: translate(30px, 30px) scale(1.12); }
                }
                @keyframes shimmer {
                    0%   { background-position: -200% center; }
                    100% { background-position: 200% center; }
                }
                @keyframes gridMove {
                    0%   { transform: translate(0, 0); }
                    100% { transform: translate(60px, 60px); }
                }
                @keyframes fadeSlideUp {
                    0%   { opacity: 0; transform: translateY(30px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .particle-float { animation: floatUp infinite ease-in-out; }
                .orb-1 { animation: orb1 18s ease-in-out infinite; }
                .orb-2 { animation: orb2 22s ease-in-out infinite; }
                .orb-3 { animation: orb3 14s ease-in-out infinite; }
                .card-enter { animation: fadeSlideUp 0.7s ease-out forwards; }
                .shimmer-text {
                    background: linear-gradient(90deg, #166534 0%, #10B981 40%, #84CC16 60%, #166534 100%);
                    background-size: 200% auto;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    animation: shimmer 4s linear infinite;
                }
            `}</style>

            <div
                ref={containerRef}
                className="min-h-screen relative flex items-center justify-end overflow-hidden md:pr-20 lg:pr-32"
                style={{ background: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 30%, #F0FFF4 60%, #ECFDF5 100%)' }}
            >
                {/* ── Animated grid pattern ── */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(16,185,129,0.07) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(16,185,129,0.07) 1px, transparent 1px)
                        `,
                        backgroundSize: '60px 60px',
                        animation: 'gridMove 8s linear infinite',
                    }}
                />

                {/* ── Large glowing orbs ── */}
                <div className="orb-1 absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(22,101,52,0.18) 0%, transparent 70%)', filter: 'blur(40px)' }} />
                <div className="orb-2 absolute -bottom-24 -right-24 w-[480px] h-[480px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(132,204,22,0.16) 0%, transparent 70%)', filter: 'blur(50px)' }} />
                <div className="orb-3 absolute top-1/2 left-1/3 w-[320px] h-[320px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }} />

                {/* ── Floating particles ── */}
                {particles.map(p => (
                    <Particle key={p.id} style={{
                        width: p.width,
                        height: p.height,
                        left: p.left,
                        top: p.top,
                        opacity: p.opacity,
                        background: p.background,
                        borderRadius: '50%',
                        animation: `floatUp ${p.animationDuration} ${p.animationDelay} ease-in-out infinite`,
                    }} />
                ))}

                {/* ── Decorative wheat-stalk SVG shapes (top-left branding) ── */}
                <div className="absolute top-8 left-8 opacity-10 pointer-events-none">
                    <svg width="120" height="180" viewBox="0 0 120 180" fill="none">
                        <line x1="60" y1="180" x2="60" y2="20" stroke="#166534" strokeWidth="3" />
                        {[30, 55, 80, 105, 130].map((y, i) => (
                            <g key={i}>
                                <ellipse cx={60 - 18} cy={y} rx="16" ry="8" fill="#166534" transform={`rotate(-30 ${60 - 18} ${y})`} />
                                <ellipse cx={60 + 18} cy={y} rx="16" ry="8" fill="#10B981" transform={`rotate(30 ${60 + 18} ${y})`} />
                            </g>
                        ))}
                    </svg>
                </div>
                <div className="absolute bottom-8 right-8 opacity-8 pointer-events-none rotate-180">
                    <svg width="80" height="130" viewBox="0 0 80 130" fill="none">
                        <line x1="40" y1="130" x2="40" y2="10" stroke="#84CC16" strokeWidth="2" />
                        {[20, 45, 70, 95].map((y, i) => (
                            <g key={i}>
                                <ellipse cx={40 - 14} cy={y} rx="12" ry="6" fill="#84CC16" transform={`rotate(-30 ${40 - 14} ${y})`} />
                                <ellipse cx={40 + 14} cy={y} rx="12" ry="6" fill="#10B981" transform={`rotate(30 ${40 + 14} ${y})`} />
                            </g>
                        ))}
                    </svg>
                </div>

                {/* ── Decorative text watermark ── */}
                <div className="absolute top-1/2 left-6 -translate-y-1/2 pointer-events-none select-none hidden lg:block"
                    style={{ writingMode: 'vertical-rl', letterSpacing: '0.4em', fontSize: '11px', color: 'rgba(22,101,52,0.12)', fontWeight: 700, textTransform: 'uppercase' }}>
                    RVSKVV • Student Portal • Registration
                </div>

                {/* ── RVSKVV branding badge (left side) ── */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 lg:left-16 lg:translate-x-0 flex flex-col items-center gap-2 pointer-events-none hidden md:flex">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
                        style={{ background: 'linear-gradient(135deg, #166534, #10B981)' }}>
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z" />
                        </svg>
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#166534' }}>RVSKVV</span>
                </div>

                {/* ── The form card (right side) ── */}
                <div className="relative z-10 w-full max-w-md px-4 py-10 card-enter">

                    {/* Glassmorphism card */}
                    <div
                        className="rounded-3xl p-7 md:p-9 w-full relative group transition-all duration-500 min-h-[540px] flex flex-col justify-center"
                        style={{
                            background: 'rgba(255,255,255,0.82)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: '1.5px solid rgba(16,185,129,0.25)',
                            boxShadow: '0 8px 40px rgba(22,101,52,0.13), 0 1.5px 8px rgba(16,185,129,0.08)',
                        }}
                    >
                        {/* Top accent bar */}
                        <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
                            style={{ background: 'linear-gradient(90deg, #166534, #10B981, #84CC16, #10B981, #166534)', backgroundSize: '200% auto', animation: 'shimmer 4s linear infinite' }} />

                        {/* Corner glow */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)', filter: 'blur(20px)' }} />

                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 shadow-md"
                                style={{ background: 'linear-gradient(135deg, #166534, #10B981)' }}>
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-extrabold shimmer-text">Student Registration</h1>
                            <p className="text-gray-500 mt-1 text-sm font-medium tracking-wide">Level 1 · College & Roll Number</p>
                            {/* Progress dots */}
                            <div className="flex items-center justify-center gap-2 mt-4">
                                <div className="w-6 h-1.5 rounded-full" style={{ background: 'linear-gradient(90deg, #166534, #10B981)' }} />
                                <div className="w-3 h-1.5 rounded-full bg-gray-200" />
                                <div className="w-3 h-1.5 rounded-full bg-gray-200" />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, #166534, #10B981)' }}>
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z" />
                                </svg>
                            </div>
                            <h2 className="text-base font-bold" style={{ color: '#166534' }}>Registration Details</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 flex-1">
                            {/* College Dropdown */}
                            <div className="relative group/input">
                                <label className="block text-xs font-semibold mb-1.5 ml-1" style={{ color: '#166534' }}>Select College</label>
                                <div className="absolute bottom-0 left-0 pl-3 flex items-center pointer-events-none" style={{ top: '1.95rem' }}>
                                    <svg className="h-5 w-5 text-gray-400 group-focus-within/input:text-[#166534] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                                    </svg>
                                </div>
                                <select
                                    name="college"
                                    required
                                    className="w-full pl-10 pr-10 py-3 rounded-xl outline-none text-sm text-gray-800 transition appearance-none"
                                    style={{
                                        border: '1.5px solid #D1D5DB',
                                        background: 'rgba(255,255,255,0.9)',
                                    }}
                                    value={formData.college}
                                    onChange={handleChange}
                                    onFocus={e => { e.target.style.borderColor = '#10B981'; e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.15)'; }}
                                    onBlur={e => { e.target.style.borderColor = '#D1D5DB'; e.target.style.boxShadow = 'none'; }}
                                >
                                    <option value="" disabled>Select College</option>
                                    <option value="Agriculture_Gwalior">College of Agriculture, Gwalior</option>
                                    <option value="Agriculture_Indore">College of Agriculture, Indore</option>
                                    <option value="Agriculture_Sehore">College of Agriculture, Sehore</option>
                                    <option value="Agriculture_Khandwa">College of Agriculture, Khandwa</option>
                                    <option value="Horticulture_Mandsaur">College of Horticulture, Mandsaur</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none" style={{ top: '1.4rem' }}>
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            {/* Roll Number Input */}
                            <div className="relative group/input">
                                <label className="block text-xs font-semibold mb-1.5 ml-1" style={{ color: '#166534' }}>Roll Number</label>
                                <div className="absolute left-0 pl-3 flex items-center pointer-events-none" style={{ top: '2.15rem' }}>
                                    <svg className="h-5 w-5 text-gray-400 group-focus-within/input:text-[#166534] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    name="rollNo"
                                    required
                                    className="w-full pl-10 pr-3 py-3 rounded-xl outline-none text-sm text-gray-800 transition"
                                    placeholder="Enter Roll Number"
                                    style={{ border: '1.5px solid #D1D5DB', background: 'rgba(255,255,255,0.9)' }}
                                    value={formData.rollNo}
                                    onChange={handleChange}
                                    onFocus={e => { e.target.style.borderColor = '#10B981'; e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.15)'; }}
                                    onBlur={e => { e.target.style.borderColor = '#D1D5DB'; e.target.style.boxShadow = 'none'; }}
                                />
                            </div>

                            {/* Proceed Button */}
                            <button
                                type="submit"
                                className="w-full text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 mt-4 transition-all duration-300"
                                style={{ background: 'linear-gradient(90deg, #166534, #10B981, #84CC16)', backgroundSize: '200% auto' }}
                                onMouseEnter={e => { e.currentTarget.style.backgroundPosition = 'right center'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(22,101,52,0.35)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.backgroundPosition = 'left center'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Proceed to Next Step
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </form>

                        {/* Footer note */}
                        <p className="text-center text-xs text-gray-400 mt-6">
                            🌿 Rajmata Vijayaraje Scindia Krishi Vishwavidyalaya
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RegistrationLevel1;
