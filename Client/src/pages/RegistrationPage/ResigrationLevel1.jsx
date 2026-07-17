import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { ProgressBar } from './components/RegistrationUI';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import StudentSearchSection from './components/StudentSearchSection';
import PersonalDetailsSection from './components/PersonalDetailsSection';

export const stepPaths = ['search', 'personal'];

const RegistrationLevel1 = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Determine current step from URL
    const currentPath = location.pathname.split('/').pop();
    let stepIndex = stepPaths.indexOf(currentPath);
    if (stepIndex === -1) stepIndex = 0;
    const currentStep = stepIndex + 1;

    // Global minimal context state with SessionStorage persistence
    const [registrationData, setRegistrationData] = useState(() => {
        const saved = sessionStorage.getItem('registrationData');
        return saved ? JSON.parse(saved) : {};
    });
    const [completedSteps, setCompletedSteps] = useState(() => {
        const saved = sessionStorage.getItem('completedSteps');
        return saved ? JSON.parse(saved) : {
            search: false,
            personal: false,
            otp: false,
            account: false,
            upload: false
        };
    });

    useEffect(() => {
        // Prevent saving File objects which cannot be stringified properly
        const dataToSave = { ...registrationData };
        delete dataToSave.photo;
        delete dataToSave.signature;
        sessionStorage.setItem('registrationData', JSON.stringify(dataToSave));
    }, [registrationData]);

    useEffect(() => {
        sessionStorage.setItem('completedSteps', JSON.stringify(completedSteps));
    }, [completedSteps]);

    const updateRegistrationData = (newData) => setRegistrationData(prev => ({ ...prev, ...newData }));
    const markStepDone = (stepName) => setCompletedSteps(prev => ({ ...prev, [stepName]: true }));
    const resetRegistration = React.useCallback(() => {
        sessionStorage.removeItem('registrationData');
        sessionStorage.removeItem('completedSteps');
        setRegistrationData({});
        setCompletedSteps({ search: false, personal: false, otp: false, account: false, upload: false });
        navigate('/student-registration/search', { replace: true });
    }, [navigate]);

    // Calculate maximum reached step for Next button
    const maxStep = completedSteps.upload ? 5 :
        completedSteps.otp ? 4 :
            completedSteps.personal ? 3 :
                completedSteps.search ? 2 : 1;

    const prevMaxStep = React.useRef(maxStep);

    useEffect(() => {
        if (maxStep > prevMaxStep.current) {
            // The user just successfully submitted a step, so maxStep increased!
            // Auto-navigate them forward to the new maxStep.
            navigate(`/student-registration/${stepPaths[maxStep - 1]}`);
        } else if (currentStep < maxStep) {
            // maxStep didn't increase, but currentStep is smaller. This means they clicked the browser's BACK button.
            if (maxStep === 2 && currentStep === 1) {
                resetRegistration();
            } else {
                // For other steps, bounce them back to their max step to prevent going backward
                navigate(`/student-registration/${stepPaths[maxStep - 1]}`, { replace: true });
            }
        } else if (currentStep > maxStep) {
            // Trying to skip ahead manually via URL
            navigate(`/student-registration/${stepPaths[maxStep - 1]}`, { replace: true });
        }

        prevMaxStep.current = maxStep;
    }, [currentStep, maxStep, navigate, resetRegistration]);

    return (
        <>
            <style>{`
                @keyframes fadeSlideUp { 0%{opacity:0;transform:translateY(20px)} 100%{opacity:1;transform:translateY(0)} }
                @keyframes orb1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(60px,-80px) scale(1.1)} 66%{transform:translate(-40px,60px) scale(0.95)} }
                @keyframes orb2 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(-70px,50px) scale(1.08)} 66%{transform:translate(50px,-60px) scale(0.92)} }
                @keyframes gridMove { 0%{transform:translate(0,0)} 100%{transform:translate(60px,60px)} }
                @keyframes revealDown {
                    0%   { opacity:0; transform:translateY(-18px) scaleY(0.94); }
                    100% { opacity:1; transform:translateY(0)   scaleY(1); }
                }
                .reveal-section { animation: revealDown 0.45s cubic-bezier(0.22,1,0.36,1) both; transform-origin: top center; }
                .section-enter { animation:fadeSlideUp 0.5s ease-out forwards; }
                .orb-1 { animation:orb1 18s ease-in-out infinite; }
                .orb-2 { animation:orb2 22s ease-in-out infinite; }
                .radio-btn input[type="radio"] { display:none; }
                .radio-btn label {
                    display:flex; align-items:center; gap:6px; cursor:pointer;
                    padding:6px 14px; border-radius:9999px; font-size:12px; font-weight:600;
                    border:1.5px solid #d1d5db; color:#6b7280; background:white; transition:all 0.2s;
                }
                .radio-btn input[type="radio"]:checked + label {
                    border-color:#10b981; color:#166534; background:#ecfdf5;
                }
                .otp-input {
                    width:100%; text-align:center; letter-spacing:0.4em;
                    font-size:1.4rem; font-weight:700; color:#166534; border:2px solid #d1d5db;
                    background:white; outline:none; transition:all 0.2s;
                }
                .Toastify__toast { border-radius:12px !important; font-size:13px; }
            `}</style>

            <ToastContainer position="top-right" autoClose={3000} />

            <div
                className="w-full relative overflow-hidden flex-grow min-h-screen"
                style={{ background: 'linear-gradient(135deg,#f0fdf4 0%,#dcfce7 30%,#f0fff4 60%,#ecfdf5 100%)' }}
            >
                {/* Animated grid */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        backgroundImage: `linear-gradient(rgba(16,185,129,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,0.07) 1px,transparent 1px)`,
                        backgroundSize: '60px 60px',
                        animation: 'gridMove 10s linear infinite',
                    }}
                />
                {/* Orbs */}
                <div className="orb-1 absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle,rgba(22,101,52,0.18) 0%,transparent 70%)', filter: 'blur(40px)' }} />
                <div className="orb-2 absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle,rgba(132,204,22,0.15) 0%,transparent 70%)', filter: 'blur(50px)' }} />

                {/* VERTICAL PROGRESS BAR (Desktop) */}
                <div className="hidden lg:block absolute top-40 left-8 xl:left-20 2xl:left-32 w-56 z-20">
                    <ProgressBar currentStep={currentStep} vertical={true} />
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-4xl mx-auto px-4 py-10 section-enter flex flex-col gap-6">

                    <Outlet context={{
                        registrationData,
                        updateRegistrationData,
                        completedSteps,
                        markStepDone,
                        resetRegistration
                    }} />

                </div>
            </div>
        </>
    );
};

export const SearchStep = () => {
    return <StudentSearchSection />;
};

export const PersonalStep = () => {
    return <PersonalDetailsSection />;
};

export default RegistrationLevel1;
