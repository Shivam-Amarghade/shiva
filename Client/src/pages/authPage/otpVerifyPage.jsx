import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../../assets/images/newmponlinelogo.png';
import { useDispatch, useSelector } from 'react-redux';
import { verifyOtp } from '../../redux/actions/authActions';
import { clearAuthMessages } from '../../redux/actions/authActions';
import AlertMessage from '../../components/AlertMessage';

const OtpVerifyPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { loading, error, successMessage } = useSelector(state => state.auth || {});
    
    const [otp, setOtp] = useState('');
    const [username, setUsername] = useState(location.state?.username || '');

    useEffect(() => {
        dispatch(clearAuthMessages());
    }, [dispatch]); 

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(verifyOtp({ username, otp }));
        // In a real app, you might want to navigate to /reset-password upon success
    };

    return (
        <div className="min-h-[calc(100vh-100px)] relative flex items-center justify-center overflow-hidden bg-[#F8FAFC]">
            {/* Background Branding Elements */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#1E3A8A] rounded-full mix-blend-multiply filter blur-[150px] opacity-20 -translate-x-1/4 -translate-y-1/4 animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#EC4899] rounded-full mix-blend-multiply filter blur-[150px] opacity-20 translate-x-1/4 translate-y-1/4"></div>
            </div>

            {/* Verify OTP Card */}
            <div className="relative z-30 w-full max-w-md px-4">
                <div className="text-center mb-8">
                    <img src={logo} alt="RVSKVV Logo" className="h-24 object-contain mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-[#1E3A8A]">Security Verification</h1>
                </div>

                <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-6 md:p-8 w-full">
                    <div className="mb-6 text-center">
                        <h2 className="text-xl font-bold text-[#1E3A8A] mb-2">Verify OTP</h2>
                        <p className="text-gray-500 font-medium text-sm">
                            Enter the OTP sent to your registered email or mobile number.
                        </p>
                    </div>

                    <AlertMessage type="error" message={error} />
                    <AlertMessage type="success" message={successMessage} />

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 tracking-wide">Username</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400 group-focus-within:text-[#1E3A8A] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    name="username"
                                    required
                                    className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] outline-none text-sm text-gray-800 transition"
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 tracking-wide">One Time Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400 group-focus-within:text-[#1E3A8A] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    name="otp"
                                    required
                                    className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg text-center tracking-[0.5em] font-bold text-xl focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] outline-none text-gray-800 transition"
                                    placeholder="••••••"
                                    maxLength="6"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#EC4899] hover:from-[#172d6e] hover:to-[#db3c87] text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:hover:shadow-md"
                        >
                            {loading ? (
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : 'Verify OTP'}
                        </button>
                    </form>
                </div>
                
                <div className="mt-8 flex justify-center space-x-4">
                    <Link to="/forgot-password" className="flex items-center text-sm font-semibold text-gray-500 hover:text-[#1E3A8A] transition group">
                        <svg className="w-4 h-4 mr-1 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                        Back
                    </Link>
                    <span className="text-gray-300">|</span>
                    <Link to="/login" className="flex items-center text-sm font-semibold text-gray-500 hover:text-[#1E3A8A] transition group">
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OtpVerifyPage;
