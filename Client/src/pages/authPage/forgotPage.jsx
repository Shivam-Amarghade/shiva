import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/images/newmponlinelogo.png';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword } from '../../redux/actions/authActions';
import { clearAuthMessages } from '../../redux/actions/authActions';
import AlertMessage from '../../components/AlertMessage';

const ForgotPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, successMessage } = useSelector(state => state.auth || {});

    const [username, setUsername] = useState('');
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        dispatch(clearAuthMessages());
    }, [dispatch]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitted(true);
        const success = await dispatch(forgotPassword({ username, action: "ForgotPassword" }));
        if (success) {
            setTimeout(() => {
                navigate('/verify-otp', { state: { username } });
            }, 500);
        }
    };

    return (
        <div className="min-h-[calc(100vh-100px)] relative flex items-center justify-center overflow-hidden bg-[#F8FAFC]">
            {/* Background Branding Elements */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full mix-blend-multiply filter blur-[150px] opacity-15 -translate-x-1/4 -translate-y-1/4 animate-pulse"
                    style={{ backgroundColor: '#166534' }}></div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full mix-blend-multiply filter blur-[150px] opacity-15 translate-x-1/4 translate-y-1/4"
                    style={{ backgroundColor: '#84CC16' }}></div>
            </div>

            {/* Forgot Password Card */}
            <div className="relative z-30 w-full max-w-md px-4">
                <div className="text-center mb-8">
                    <img src={logo} alt="RVSKVV Logo" className="h-24 object-contain mx-auto mb-4" />
                    <h1 className="text-2xl font-bold" style={{ color: '#166534' }}>Account Recovery</h1>
                </div>

                <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,101,52,0.10)] p-6 md:p-8 w-full border border-[#D1D5DB] relative">
                    {/* Top accent stripe */}
                    <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                        style={{ background: 'linear-gradient(90deg, #166534, #10B981, #84CC16)' }}></div>

                    <div className="mb-6 text-center">
                        {/* Lock icon */}
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                            style={{ background: 'linear-gradient(135deg, #166534, #10B981)' }}>
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M15 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: '#166534' }}>Forgot Password</h2>
                        <p className="text-gray-500 font-medium text-sm">
                            Enter your registered Username to receive password reset instructions.
                        </p>
                    </div>

                    <AlertMessage type="error" message={error} />
                    {submitted && <AlertMessage type="success" message={successMessage} />}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 tracking-wide">
                                Username (Enrollment No. / Roll No.)
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400 group-focus-within:text-[#166534] transition-colors"
                                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    name="username"
                                    required
                                    className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg outline-none text-sm text-gray-800 transition hover:border-green-300"
                                    placeholder="Enter your username or enrollment no"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    onFocus={e => e.target.style.borderColor = '#10B981'}
                                    onBlur={e => e.target.style.borderColor = ''}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-[0_8px_20px_rgba(22,101,52,0.35)] transition flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:hover:shadow-md transform hover:-translate-y-0.5 duration-200"
                            style={{ background: 'linear-gradient(90deg, #166534, #10B981)' }}
                        >
                            {loading ? (
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Send Reset Link
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="mt-8 flex justify-center">
                    <Link to="/login" className="flex items-center text-sm font-semibold text-gray-500 transition group hover:text-[#166534]">
                        <svg className="w-4 h-4 mr-1 transform group-hover:-translate-x-1 transition-transform"
                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPage;
