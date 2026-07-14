import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRole } from '../../redux/actions/RoleAction';
import { clearAuthMessages } from '../../redux/actions/authActions';
import AlertMessage from '../../components/AlertMessage';
import logo from '../../assets/images/newmponlinelogo.png';

const LoginPage = () => {
    let dispatch = useDispatch();
    let roles = useSelector((state) => state.role?.roles || []);
    const { loading, error, successMessage } = useSelector((state) => state.auth || {});

    useEffect(() => {
        dispatch(clearAuthMessages());
        dispatch(fetchRole());
    }, [dispatch]);

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        captcha: '',
        role: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login attempt:', formData);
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

            <div className="relative z-10 w-full max-w-md px-4 py-8">
                <div className="text-center mb-8">
                    <img src={logo} alt="RVSKVV Logo" className="h-24 object-contain mx-auto mb-4" />
                    <h1 className="text-2xl font-bold" style={{ color: '#166534' }}>Student Portal Login</h1>
                </div>

                <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,101,52,0.10)] p-6 md:p-8 w-full max-w-md mx-auto relative group transition-transform duration-500 hover:shadow-[0_8px_30px_rgba(22,101,52,0.18)] border border-[#D1D5DB]">

                    {/* Top accent stripe */}
                    <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                        style={{ background: 'linear-gradient(90deg, #166534, #10B981, #84CC16)' }}></div>

                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #166534, #10B981)' }}>
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold" style={{ color: '#166534' }}> Login</h2>
                    </div>

                    <AlertMessage type="error" message={error} />
                    <AlertMessage type="success" message={successMessage} />

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Role Selection Dropdown */}
                        <div className="relative group/input">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400 group-focus-within/input:text-[#166534] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <select
                                name="role"
                                required
                                className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg focus:ring-2 outline-none text-sm text-gray-800 transition appearance-none bg-white hover:border-green-300"
                                style={{ '--tw-ring-color': '#10B981' }}
                                value={formData.role}
                                onChange={handleChange}
                                onFocus={e => e.target.style.borderColor = '#10B981'}
                                onBlur={e => e.target.style.borderColor = ''}
                            >
                                <option value="" disabled>Select User Role</option>
                                {roles.length > 0 ? (
                                    roles.map((r, i) => (
                                        <option key={i} value={r.id || r.RoleId || r.role_id || r.roleId || r.RoleName || r.name || r}>
                                            {r.name || r.RoleName || r.role_name || r.roleName || r.Role_Name || r}
                                        </option>
                                    ))
                                ) : (
                                    <option value="student">Student</option>
                                )}
                            </select>
                            {/* Custom Dropdown Arrow */}
                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                </svg>
                            </div>
                        </div>

                        {/* Username Input */}
                        <div className="relative group/input">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400 group-focus-within/input:text-[#166534] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                name="username"
                                required
                                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg outline-none text-sm text-gray-800 transition hover:border-green-300"
                                placeholder="User ID / Enrollment No."
                                value={formData.username}
                                onChange={handleChange}
                                onFocus={e => e.target.style.borderColor = '#10B981'}
                                onBlur={e => e.target.style.borderColor = ''}
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative group/input">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400 group-focus-within/input:text-[#166534] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                type="password"
                                name="password"
                                required
                                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg outline-none text-sm text-gray-800 transition hover:border-green-300"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                onFocus={e => e.target.style.borderColor = '#10B981'}
                                onBlur={e => e.target.style.borderColor = ''}
                            />
                        </div>

                        {/* Login Button — gradient-login */}
                        <button
                            type="submit"
                            className="w-full text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-[0_8px_20px_rgba(22,101,52,0.35)] transition flex items-center justify-center gap-2 mt-2 transform hover:-translate-y-0.5 duration-200"
                            style={{ background: 'linear-gradient(90deg, #166534, #10B981)' }}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
                            </svg>
                            Login
                        </button>
                    </form>

                    {/* Footer Links */}
                    <div className="flex justify-between items-center mt-6 text-sm">
                        <Link to="/forgot-password" className="flex items-center gap-1.5 text-gray-500 font-medium transition hover:text-[#10B981]">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                            </svg>
                            Forgot Password?
                        </Link>
                    </div>
                </div>

                <div className="mt-8 flex justify-center">
                    <Link to="/" className="flex items-center text-sm font-semibold text-gray-500 transition group hover:text-[#166534]">
                        <svg className="w-4 h-4 mr-1 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
