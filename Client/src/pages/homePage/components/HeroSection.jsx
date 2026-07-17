import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../../../assets/images/Cover-Images_qvKSJe75C.webp';
import introLogo from '../../../assets/images/introLogo.png';

const HeroSection = () => {
    const particlesRef = useRef(null);
    const [introState, setIntroState] = useState('initial'); // 'initial', 'center', 'zoom', 'fade', 'done'

    useEffect(() => {
        const t1 = setTimeout(() => setIntroState('center'), 100);
        const t2 = setTimeout(() => setIntroState('zoom'), 1200);
        const t3 = setTimeout(() => setIntroState('fade'), 2000);
        const t4 = setTimeout(() => setIntroState('done'), 2500);
        return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
    }, []);

    useEffect(() => {
        const container = particlesRef.current;
        if (!container) return;

        // Create floating particles
        const particleCount = 20;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 4 + 2;
            particle.className = 'absolute rounded-full opacity-0';
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                background: rgba(255,255,255,${Math.random() * 0.4 + 0.1});
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: floatParticle ${Math.random() * 8 + 6}s ease-in-out ${Math.random() * 5}s infinite;
            `;
            container.appendChild(particle);
        }

        return () => {
            while (container.firstChild) {
                container.removeChild(container.firstChild);
            }
        };
    }, []);

    return (
        <>
            {/* Keyframe styles */}
            <style>{`
                @keyframes floatParticle {
                    0%, 100% {
                        transform: translateY(0) translateX(0);
                        opacity: 0;
                    }
                    25% {
                        opacity: 0.6;
                    }
                    50% {
                        transform: translateY(-60px) translateX(20px);
                        opacity: 0.4;
                    }
                    75% {
                        opacity: 0.6;
                    }
                }

                @keyframes shimmer {
                    0% {
                        background-position: -200% center;
                    }
                    100% {
                        background-position: 200% center;
                    }
                }

                @keyframes pulseGlow {
                    0%, 100% {
                        box-shadow: 0 0 20px rgba(245, 158, 11, 0.3);
                    }
                    50% {
                        box-shadow: 0 0 40px rgba(245, 158, 11, 0.6);
                    }
                }

                @keyframes slideInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes slideInDown {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes expandWidth {
                    from { width: 0; }
                    to { width: 100%; }
                }

                .hero-badge {
                    animation: slideInDown 0.8s ease-out forwards, pulseGlow 3s ease-in-out 1s infinite;
                }

                .hero-title {
                    animation: slideInUp 0.9s ease-out 0.2s both;
                }

                .hero-subtitle {
                    animation: slideInUp 0.9s ease-out 0.5s both;
                }

                .hero-divider {
                    animation: expandWidth 1s ease-out 0.7s both;
                }

                .hero-tagline {
                    animation: slideInUp 0.9s ease-out 0.8s both;
                }

                .hero-btn {
                    animation: slideInUp 0.9s ease-out 1s both;
                }

                .hero-bottom-bar {
                    animation: fadeIn 1s ease-out 1.2s both;
                }

                .shimmer-text {
                    background: linear-gradient(
                        90deg,
                        #F59E0B 0%,
                        #FBBF24 25%,
                        #FDE68A 50%,
                        #FBBF24 75%,
                        #F59E0B 100%
                    );
                    background-size: 200% auto;
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: shimmer 4s linear infinite;
                }
            `}</style>

            <section className="relative w-full min-h-[600px] md:min-h-[700px] flex flex-col overflow-hidden">
                {/* Splash Animation Overlay */}
                {introState !== 'done' && (
                    <div
                        className={`absolute inset-0 z-[100] bg-transparent flex transition-opacity duration-500 overflow-hidden pointer-events-none
                            ${introState === 'fade' ? 'opacity-0' : 'opacity-100'}
                        `}
                    >
                        <img
                            src={introLogo}
                            alt="Intro Logo"
                            className="absolute transition-all ease-in-out object-contain drop-shadow-2xl"
                            style={{
                                transitionDuration: introState === 'center' ? '1100ms' : introState === 'zoom' ? '800ms' : '500ms',
                                ...(introState === 'initial' ? {
                                    top: '20px',
                                    left: '20px',
                                    width: '80px',
                                    height: '80px',
                                    transform: 'translate(0, 0) rotate(0deg)',
                                } : introState === 'center' ? {
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%) rotate(0deg)',
                                    width: '250px',
                                    height: '250px',
                                } : introState === 'zoom' ? {
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%) rotate(0deg)',
                                    width: '700px',
                                    height: '700px',
                                    opacity: 1
                                } : { // fade
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%) rotate(180deg)',
                                    width: '700px',
                                    height: '700px',
                                    opacity: 0
                                })
                            }}
                        />
                    </div>
                )}

                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${bgImage})` }}
                ></div>

                {/* Dark overlay with green tint */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(160deg, rgba(6, 35, 18, 0.92) 0%, rgba(15, 60, 35, 0.85) 40%, rgba(10, 45, 25, 0.80) 70%, rgba(22, 101, 52, 0.75) 100%)',
                    }}
                ></div>

                {/* Radial glow accents */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div
                        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.08]"
                        style={{ background: 'radial-gradient(circle, #84CC16, transparent)' }}
                    ></div>
                    <div
                        className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.06]"
                        style={{ background: 'radial-gradient(circle, #10B981, transparent)' }}
                    ></div>
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.04]"
                        style={{ background: 'radial-gradient(circle, #F59E0B, transparent)' }}
                    ></div>
                </div>

                {/* Floating particles container */}
                <div ref={particlesRef} className="absolute inset-0 pointer-events-none overflow-hidden"></div>

                {/* Main content */}
                <div className={`relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 transition-opacity duration-1000 ${introState === 'initial' || introState === 'center' || introState === 'zoom' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                    <div className="text-center max-w-5xl mx-auto py-20 md:py-28">

                        {/* University Name — NO transition/animation on text itself */}
                        <h1 className="hero-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight tracking-tight mb-4">
                            Rajmata Vijayaraje Scindia
                            <br />
                            <span className="text-white">
                                Krishi Vishwa Vidyalaya
                            </span>
                        </h1>

                        {/* Hindi subtitle */}
                        <p className="hero-subtitle text-white/70 text-base sm:text-lg md:text-xl font-medium mb-6 tracking-wide">
                            राजमाता विजयाराजे सिंधिया कृषि विश्वविद्यालय, ग्वालियर
                        </p>

                        {/* Accent divider */}
                        <div className="flex justify-center mb-6">
                            <div
                                className="hero-divider h-[3px] rounded-full max-w-[200px]"
                                style={{
                                    background: 'linear-gradient(90deg, transparent, #F59E0B, #84CC16, #F59E0B, transparent)',
                                }}
                            ></div>
                        </div>

                        {/* Tagline */}
                        <p className="hero-tagline text-green-100/80 text-sm sm:text-base md:text-lg font-light mb-10 max-w-2xl mx-auto leading-relaxed">
                            Empowering Agriculture through Innovation, Education &amp; Research
                        </p>

                        {/* Result Open Button */}
                        <div className="hero-btn">
                            <Link
                                to="/Result"
                                className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(245,158,11,0.4)]"
                                style={{
                                    background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                                    color: '#1a1a1a',
                                }}
                            >
                                {/* Button shine effect */}
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>

                                {/* Icon */}
                                <span className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/25">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </span>
                                <span className="relative z-10">Result Open</span>
                                <svg className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom info bar */}
                <div className="hero-bottom-bar relative z-10 border-t border-white/10"
                    style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(12px)' }}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
                        <div className="flex items-center gap-2 text-white/60">


                        </div>
                        <div className="flex items-center gap-4 text-white/60">


                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HeroSection;
