import React from 'react';
import mponlineLogo from '../../../assets/images/MPO_footer.png';

const ContactUs = () => {
    return (
        <section className="rounded-3xl py-24 px-6 bg-[#F8FAFC] text-gray-800 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-96 h-96 rounded-full mix-blend-multiply filter blur-[120px] opacity-10 animate-pulse"
                style={{ backgroundColor: '#95cbaaff' }}></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full mix-blend-multiply filter blur-[120px] opacity-10"
                style={{ backgroundColor: '#84CC16' }}></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-20" data-aos="fade-up">
                    <span className="font-bold tracking-wider uppercase text-sm mb-3 block" style={{ color: '#10B981' }}>
                        Reach Out To Us
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-5" style={{ color: '#166534' }}>
                        Contact Us
                    </h2>
                    {/* Gradient divider */}
                    <div className="w-24 h-1 mx-auto rounded mb-5"
                        style={{ background: 'linear-gradient(90deg, #166534, #10B981, #84CC16, #F59E0B)' }}></div>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                        Have questions about our university portals or need technical assistance? We're here to help.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">

                    {/* Development Office */}
                    <div className="rounded-3xl shadow-[0_4px_25px_rgba(22,101,52,0.2)] p-8 lg:p-10 text-white relative overflow-hidden group flex flex-col"
                        style={{ background: 'linear-gradient(135deg, #69b887ff, #107336ff)' }}
                        data-aos="fade-up" data-aos-delay="100">
                        {/* Abstract shape */}
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-500"></div>

                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-2xl lg:text-3xl font-bold mb-2">Development Office</h3>
                                <p className="text-green-100 text-sm lg:text-base font-medium">MPOnline Limited (Govt of MP &amp; TCSL)</p>
                            </div>
                            <div className="bg-white p-2 rounded-xl shadow-sm shrink-0 ml-4">
                                <img src={mponlineLogo} alt="MPOnline" className="h-8 lg:h-10 object-contain" />
                            </div>
                        </div>

                        <ul className="space-y-6 flex-grow">
                            <li className="flex items-start gap-4">
                                <div className="bg-white/10 p-3 rounded-xl shrink-0">
                                    <svg className="w-6 h-6 text-green-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    </svg>
                                </div>
                                <p className="text-gray-100 text-base leading-relaxed pt-1">
                                    3rd floor State IT Park Abbas nagar near RGPV Gandhi Nagar Bhopal 462033
                                </p>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="bg-white/10 p-3 rounded-xl shrink-0">
                                    <svg className="w-6 h-6 text-green-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                    </svg>
                                </div>
                                <p className="text-gray-100 font-medium text-lg">0755 6720222</p>
                            </li>
                        </ul>
                    </div>

                    {/* Corporate Office */}
                    <div className="bg-white rounded-3xl shadow-[0_4px_25px_rgba(22,101,52,0.08)] p-8 lg:p-10 border border-[#D1D5DB] relative group flex flex-col"
                        data-aos="fade-up" data-aos-delay="200">
                        <div className="mb-8">
                            <h3 className="text-2xl lg:text-3xl font-bold mb-2" style={{ color: '#166534' }}>
                                Corporate Office
                            </h3>
                            <h4 className="text-sm lg:text-base font-semibold uppercase tracking-wider" style={{ color: '#F59E0B' }}>
                                MPOnline Corporate Park
                            </h4>
                        </div>

                        <ul className="space-y-6 flex-grow mb-8">
                            <li className="flex items-start gap-4">
                                <div className="p-3 rounded-xl shrink-0" style={{ backgroundColor: '#DCFCE7' }}>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                        style={{ color: '#166534' }}>
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    </svg>
                                </div>
                                <p className="text-gray-600 text-base leading-relaxed pt-1">
                                    Office block OB-14 TO 17, 4th Floor, DB City Corporate Park, Arera Hills, Opp. Zone 1, M.P. Nagar, Bhopal. (M.P.) India - 462 011
                                </p>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="p-3 rounded-xl shrink-0" style={{ backgroundColor: '#DCFCE7' }}>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                        style={{ color: '#166534' }}>
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
                                    </svg>
                                </div>
                                <a href="https://www.mponline.gov.in" target="_blank" rel="noreferrer"
                                    className="font-semibold hover:underline text-base" style={{ color: '#10B981' }}>
                                    www.mponline.gov.in
                                </a>
                            </li>
                        </ul>

                        <div className="flex gap-4 flex-col sm:flex-row mt-auto">
                            <a href="https://maps.google.com/?q=DB+City+Corporate+Park,+Arera+Hills,+Bhopal"
                                target="_blank" rel="noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 py-4 px-4 rounded-xl font-semibold transition border"
                                style={{ backgroundColor: '#F8FAFC', color: '#166534', borderColor: '#D1D5DB' }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#DCFCE7'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#F8FAFC'}>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                                </svg>
                                Directions
                            </a>
                            <a href="mailto:support@mponline.gov.in"
                                className="flex-1 flex items-center justify-center gap-2 text-white py-4 px-4 rounded-xl font-semibold transition shadow-md"
                                style={{ background: 'linear-gradient(90deg, #166534, #10B981)' }}>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                                Email Us
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactUs;
