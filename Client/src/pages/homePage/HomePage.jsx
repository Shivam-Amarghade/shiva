import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from './components/HeroSection';
import QuickStatsSection from './components/QuickStatsSection';
import AboutMissionSection from './components/AboutMissionSection';
import ServicesPortalsGrid from './components/ServicesPortalsGrid';

import ContactUs from './components/ContactUs';
import logo from '../../assets/images/newmponlinelogo.png';
import collegeLog from "../../assets/images/rvskvvLogo.png"
const HomePage = () => {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
            <div className="bg-white py-4 px-6 shadow-sm z-30 relative flex justify-between items-center">
                <img src={collegeLog} alt="RVSKVV Logo" className="h-20 object-contain" />
                <img src={logo} alt="RVSKVV Logo" className="h-20 object-contain" />

            </div>
            <HeroSection />
            <QuickStatsSection />
            <AboutMissionSection />
            <ServicesPortalsGrid />

            <ContactUs />
        </div>
    );
};

export default HomePage;
