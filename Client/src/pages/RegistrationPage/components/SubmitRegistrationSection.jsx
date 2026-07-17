import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiLoader, FiAlertCircle } from 'react-icons/fi';
import { SectionCard } from './RegistrationUI';
import { submitRegistration } from '../../../redux/actions/RegistrationActions';
import { toast } from 'react-toastify';

const SubmitRegistrationSection = () => {
    const { registrationData, completedSteps } = useOutletContext();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { loading: submitting } = useSelector(state => state.registration);

    const { search, personal, otp, account, upload } = completedSteps;
    const canSubmit = search && personal && otp && account && upload;

    const handleFinalSubmit = async () => {
        if (!canSubmit) return;

        const formData = new FormData();

        // Append all text fields
        const keysToSkip = ['photo', 'signature', 'photoPreview', 'signaturePreview', 'studentDetails'];
        Object.keys(registrationData).forEach(key => {
            if (!keysToSkip.includes(key)) {
                formData.append(key, registrationData[key]);
            }
        });

        // Append files
        if (registrationData.photo) {
            formData.append('photo', registrationData.photo);
        }
        if (registrationData.signature) {
            formData.append('signature', registrationData.signature);
        }

        const success = await dispatch(submitRegistration(formData));
        if (success) {
            toast.success("Registration submitted successfully!");
            setTimeout(() => {
                navigate('/');
            }, 2000);
        } else {
            toast.error("Failed to submit registration. Please try again.");
        }
    };

    if (!upload) return null;

    return (
        <div className="mb-10 reveal-section">
            <SectionCard
                title="Submit Registration"
                icon={FiCheckCircle}
                subtitle="Review and submit your registration"
                unlocked={canSubmit}
                disabled={false}
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                    {[
                        { label: 'Student Search', done: search },
                        { label: 'Personal Details', done: personal },
                        { label: 'OTP Verified', done: otp },
                        { label: 'Account Setup', done: account },
                        { label: 'Photo Uploaded', done: !!registrationData?.photo },
                        { label: 'Signature Uploaded', done: !!registrationData?.signature },
                    ].map(item => (
                        <div key={item.label}
                            className="flex items-center gap-2 text-sm px-3 py-2 rounded-xl"
                            style={{
                                background: item.done ? 'rgba(16,185,129,0.08)' : 'rgba(229,231,235,0.5)',
                                border: `1px solid ${item.done ? 'rgba(16,185,129,0.25)' : 'rgba(209,213,219,0.6)'}`,
                            }}
                        >
                            {item.done
                                ? <FiCheckCircle size={14} className="text-emerald-600 flex-shrink-0" />
                                : <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                            }
                            <span className={`font-medium text-xs ${item.done ? 'text-emerald-800' : 'text-gray-400'}`}>{item.label}</span>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={!canSubmit || submitting}
                    className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white text-sm transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                        background: canSubmit
                            ? 'linear-gradient(135deg,#166534 0%,#10b981 50%,#84cc16 100%)'
                            : 'linear-gradient(135deg,#9ca3af,#d1d5db)',
                    }}
                    onMouseEnter={e => { if (canSubmit) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(22,101,52,0.35)'; } }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = ''; }}
                >
                    {submitting
                        ? <><FiLoader className="animate-spin" size={18} /> Submitting Registration…</>
                        : <><FiCheckCircle size={18} /> Submit Registration</>
                    }
                </button>

                {!canSubmit && (
                    <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
                        <FiAlertCircle size={12} /> Complete all sections above to enable submission.
                    </p>
                )}
            </SectionCard>
        </div>
    );
};

export default SubmitRegistrationSection;
