import React from 'react';
import { Link } from 'react-router-dom';
import mpLogo from "../assets/images/MPO_footer.png";
import collegeLog from "../assets/images/rvskvvLogo.png";
import logo from "../assets/images/newmponlinelogo.png";

const Header = () => {
    return (
        <header className="w-full fixed top-0 z-50 shadow-lg">
            {/* Top Premium Gradient Utility Bar — linear-gradient(90deg, #166534 0%, #6ed3b2ff 50%, #d0f39cff 100%) */}
            <div style={{ background: 'linear-gradient(90deg, #04592aff 0%, #157051ff 50%, #7f5a32ff 100%)' }}
                className="text-white text-xs py-2 px-6 flex justify-between items-center drop-shadow-md">
                <div className="flex items-center gap-6 font-medium tracking-wide">
                    <img src={mpLogo} alt="MPOnline" className="h-4 hidden sm:block opacity-90" />
                    <Link to="/" className="hover:text-[#F59E0B] transition-colors hidden sm:block">Home</Link>
                    <a href="https://www.mponline.gov.in" target="_blank" rel="noreferrer"
                        className="hover:text-[#F59E0B] transition-colors hidden sm:block">MPOnline Portal</a>
                </div>
                <div className="flex items-center gap-6 font-medium">
                    <span className="hidden sm:block opacity-90 text-white/80">Help Line No: 0755-6720200</span>
                    {/* Login CTA — Golden Amber #F59E0B with green gradient bg */}
                    <Link to="/login"
                        style={{ background: 'linear-gradient(90deg, #f3ff51ff, #e3f02bff)' }}
                        className="px-5 py-1.5 rounded-full text-black font-extrabold transition shadow-[0_2px_12px_rgba(16,185,129,0.5)] hover:scale-105 hover:shadow-[0_4px_18px_rgba(16,185,129,0.7)] transform border border-white/20">
                        Login
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
