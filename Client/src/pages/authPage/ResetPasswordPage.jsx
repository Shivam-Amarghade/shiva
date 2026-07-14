import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { resetPassword } from '../../redux/actions/authActions';
import { clearAuthMessages } from '../../redux/actions/authActions';
import AlertMessage from '../../components/AlertMessage';
import logo from '../../assets/images/newmponlinelogo.png';

const ResetPasswordPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { loading, error, successMessage } = useSelector(state => state.auth || {});

    const [formData, setFormData] = useState({
        newPassword: '',
        confirmPassword: ''
    });
    const [localError, setLocalError] = useState('');

    useEffect(() => {
        dispatch(clearAuthMessages());
    }, [dispatch]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setLocalError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const success = await dispatch(resetPassword(formData));
        if (success) {
            setTimeout(() => {
                navigate('/login');
            }, 1500);
        }
        else {
            setLocalError("Passwords do not match!");
            return;
        }
    };

    return (
        <div className="min-h-[calc(100vh-100px)] relative flex items-center justify-center overflow-hidden bg-[#F8FAFC]">
            {/* Background Branding Elements */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#1E3A8A] rounded-full mix-blend-multiply filter blur-[150px] opacity-20 -translate-x-1/4 -translate-y-1/4 animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#EC4899] rounded-full mix-blend-multiply filter blur-[150px] opacity-20 translate-x-1/4 translate-y-1/4"></div>
            </div>

            <div className="relative z-10 w-full max-w-md px-4 py-8">
                <div className="text-center mb-8">
                    <img src={logo} alt="RVSKVV Logo" className="h-24 object-contain mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-[#1E3A8A]">Reset Password</h1>
                </div>

                <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-6 md:p-8 w-full max-w-md mx-auto relative group transition-transform duration-500 hover:shadow-[0_8px_30px_rgba(30,58,138,0.15)]">
                    <div className="flex items-center gap-3 mb-6">
                        <svg className="w-6 h-6 text-[#1E3A8A]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                        <h2 className="text-xl font-bold text-[#1E3A8A]">Create New Password</h2>
                    </div>

                    <AlertMessage type="error" message={localError || error} />
                    <AlertMessage type="success" message={successMessage} />

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* New Password Input */}
                        <div className="relative group/input">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400 group-focus-within/input:text-[#1E3A8A] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                type="password"
                                name="newPassword"
                                required
                                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] outline-none text-sm text-gray-800 transition hover:border-blue-300"
                                placeholder="New Password"
                                value={formData.newPassword}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Confirm Password Input */}
                        <div className="relative group/input">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400 group-focus-within/input:text-[#1E3A8A] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                type="password"
                                name="confirmPassword"
                                required
                                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] outline-none text-sm text-gray-800 transition hover:border-blue-300"
                                placeholder="Confirm New Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#EC4899] hover:from-[#172d6e] hover:to-[#db3c87] text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 mt-4 transform hover:-translate-y-0.5 duration-200"
                            onClick={handleSubmit}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            Update Password
                        </button>
                    </form>
                </div>

                <div className="mt-8 flex justify-center">
                    <Link to="/login" className="flex items-center text-sm font-semibold text-gray-500 hover:text-[#1E3A8A] transition group">
                        <svg className="w-4 h-4 mr-1 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
