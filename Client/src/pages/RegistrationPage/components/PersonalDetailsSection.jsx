import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { generateOtp, verifyOtp, submitRegistration } from '../../../redux/actions/RegistrationActions';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { FiUser, FiCheckCircle, FiShield, FiKey, FiEye, FiEyeOff, FiUpload, FiCamera, FiLoader } from 'react-icons/fi';
import { SectionCard, ActionButton, ImageUploadCard, InputWrapper, FieldError } from './RegistrationUI';
import { SEMESTERS, GENDERS, CATEGORIES } from './RegistrationConstants';
import { toast } from 'react-toastify';

const inputClass = "w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";
const errorClass = "text-xs text-red-500 mt-1";

const PersonalDetailsSection = () => {
    const { registrationData, updateRegistrationData, completedSteps, markStepDone, resetRegistration } = useOutletContext();
    const searchDone = completedSteps.search;

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { studentDetails, error: reduxError } = useSelector(state => state.registration);

    // Fallback to session storage if Redux is cleared on reload
    const activeDetails = studentDetails || registrationData || {};

    // ==========================================
    // 1. Personal Details State & Logic
    // ==========================================
    const [personalDone, setPersonalDone] = useState(completedSteps.personal || false);
    const [personalLoading, setPersonalLoading] = useState(false);
    
    const [formData, setFormData] = useState({
        studentName: registrationData.studentName || '',
        collegeName: registrationData.collegeName || '',
        course: registrationData.course || '',
        branch: registrationData.branch || '',
        semester: registrationData.semester || '',
        fatherName: registrationData.fatherName || '',
        motherName: registrationData.motherName || '',
        dob: registrationData.dob || '',
        gender: registrationData.gender || '',
        category: registrationData.category || '',
        mpDomicile: registrationData.mpDomicile || '',
        mobile: registrationData.mobile || '',
        email: registrationData.email || ''
    });
    const [errors, setErrors] = useState({});

    // We don't refill formData with studentDetails. 
    // Backend details stay in activeDetails and are shown as read-only.

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validatePersonal = () => {
        let newErrors = {};
        if (!getVal(formData.studentName, activeDetails?.studentName || activeDetails?.name)) newErrors.studentName = "Required";
        if (!getVal(formData.fatherName, activeDetails?.fatherName || activeDetails?.parentName)) newErrors.fatherName = "Required";
        if (!getVal(formData.motherName, activeDetails?.motherName)) newErrors.motherName = "Required";
        if (!getVal(formData.dob, activeDetails?.dob || activeDetails?.dateOfBirth)) newErrors.dob = "Required";
        if (!getVal(formData.gender, activeDetails?.gender)) newErrors.gender = "Required";
        if (!getVal(formData.category, activeDetails?.category)) newErrors.category = "Required";
        if (!getVal(formData.mpDomicile, activeDetails?.isMpDomicile !== undefined ? 'Yes' : (activeDetails?.mpDomicile !== undefined ? 'Yes' : ''))) newErrors.mpDomicile = "Required";

        const currentMobile = getVal(formData.mobile, activeDetails?.mobileNo);
        if (!currentMobile) {
            newErrors.mobile = "Required";
        } else if (!/^[0-9]{10}$/.test(currentMobile)) {
            newErrors.mobile = "Invalid mobile";
        }

        const currentEmail = getVal(formData.email, activeDetails?.emailId);
        if (!currentEmail) {
            newErrors.email = "Required";
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(currentEmail)) {
            newErrors.email = "Invalid email";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSendOtp = async (e) => {
        e.preventDefault();
        if (!validatePersonal()) return;

        const otpPayload = {
            mobileNo: getVal(formData.mobile, activeDetails?.mobileNo || activeDetails?.mobile),
            username: activeDetails?.rollNo || activeDetails?.rollNumber || registrationData?.rollNumber || getVal(formData.studentName, activeDetails?.studentName || activeDetails?.name),
            emailId: getVal(formData.email, activeDetails?.emailId || activeDetails?.email),
            action: "Registration"
        };

        setPersonalLoading(true);
        const success = await dispatch(generateOtp(otpPayload));
        setPersonalLoading(false);

        if (success) {
            toast.success("OTP sent successfully to your email and mobile");
            setPersonalDone(true);
            markStepDone('personal');
            updateRegistrationData(formData);
        } else {
            toast.error(reduxError || "Failed to send OTP");
        }
    };

    // ==========================================
    // 2. OTP Verification State & Logic
    // ==========================================
    const [otpValue, setOtpValue] = useState('');
    const [otpError, setOtpError] = useState('');
    const [otpVerifying, setOtpVerifying] = useState(false);
    const [otpVerified, setOtpVerified] = useState(completedSteps.otp || false);

    const handleVerifyOtp = async () => {
        if (otpValue.length !== 6) {
            setOtpError("OTP must be 6 digits");
            return;
        }

        setOtpVerifying(true);
        const success = await dispatch(verifyOtp({ 
            mobileNo: getVal(formData.mobile, activeDetails?.mobileNo || activeDetails?.mobile), 
            username: activeDetails?.rollNo || activeDetails?.rollNumber || registrationData?.rollNumber || getVal(formData.studentName, activeDetails?.studentName || activeDetails?.name), 
            otp: otpValue 
        }));
        setOtpVerifying(false);

        if (success) {
            toast.success("OTP verified successfully!");
            setOtpVerified(true);
            markStepDone('otp');
        } else {
            setOtpError(reduxError || "Invalid or expired OTP");
        }
    };

    // ==========================================
    // 3. Account Creation State & Logic
    // ==========================================
    const [passwords, setPasswords] = useState({ create: '', confirm: '' });
    const [passErrors, setPassErrors] = useState({});
    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const validatePasswords = () => {
        let errs = {};
        const p = passwords.create;
        if (!p) {
            errs.create = "Password is required";
        } else if (p.length < 8) {
            errs.create = "At least 8 characters required";
        } else if (!/[A-Z]/.test(p)) {
            errs.create = "One uppercase letter required";
        } else if (!/[a-z]/.test(p)) {
            errs.create = "One lowercase letter required";
        } else if (!/[0-9]/.test(p)) {
            errs.create = "One number required";
        } else if (!/[!@#$%^&*]/.test(p)) {
            errs.create = "One special character required";
        }
        
        if (passwords.confirm !== p) {
            errs.confirm = "Passwords do not match";
        }
        
        setPassErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswords(prev => ({ ...prev, [name]: value }));
        if (passErrors[name]) {
            setPassErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // ==========================================
    // 4. Upload Documents State & Logic
    // ==========================================
    const [photoFile, setPhotoFile] = useState(null);
    const [photoPreview, setPhotoPreview] = useState('');
    const [photoError, setPhotoError] = useState('');
    
    const [signatureFile, setSignatureFile] = useState(null);
    const [signaturePreview, setSignaturePreview] = useState('');
    const [signatureError, setSignatureError] = useState('');

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        const sizeKB = file.size / 1024;
        let err = "";
        if (sizeKB < 10 || sizeKB > 150) {
            err = "File size must be between 10 KB and 150 KB";
        }

        if (err) {
            if (type === 'photo') {
                setPhotoFile(null);
                setPhotoPreview('');
                setPhotoError(err);
            } else {
                setSignatureFile(null);
                setSignaturePreview('');
                setSignatureError(err);
            }
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            if (type === 'photo') {
                setPhotoFile(file);
                setPhotoPreview(reader.result);
                setPhotoError('');
            } else {
                setSignatureFile(file);
                setSignaturePreview(reader.result);
                setSignatureError('');
            }
        };
        reader.readAsDataURL(file);
    };

    // ==========================================
    // 5. Final Submit Logic
    // ==========================================
    const [submitting, setSubmitting] = useState(false);

    const handleFinalSubmit = async () => {
        if (!validatePasswords()) {
            toast.error("Please fix password errors");
            return;
        }
        if (!photoFile) {
            setPhotoError("Photograph is required");
            return;
        }
        if (!signatureFile) {
            setSignatureError("Signature is required");
            return;
        }

        setSubmitting(true);
        
        const submitData = {
            rollNo: activeDetails?.rollNo || activeDetails?.rollNumber || registrationData?.rollNumber || "",
            collegeCode: activeDetails?.collegeCode || registrationData?.college || "",
            session: activeDetails?.session || "",
            studentType: activeDetails?.studentType || "",
            name: activeDetails?.studentName || activeDetails?.name || formData.studentName || "",
            courseCode: activeDetails?.courseCode || activeDetails?.courseId || formData.course || "",
            branchCode: activeDetails?.branchCode || activeDetails?.branchId || formData.branch || "",
            fatherName: activeDetails?.fatherName || activeDetails?.parentName || formData.fatherName || "",
            motherName: activeDetails?.motherName || formData.motherName || "",
            dob: activeDetails?.dob || activeDetails?.dateOfBirth || formData.dob || "",
            category: activeDetails?.category || formData.category || "",
            gender: activeDetails?.gender || formData.gender || "",
            mpDomicile: (activeDetails?.isMpDomicile !== undefined ? (activeDetails?.isMpDomicile ? "Yes" : "No") : (activeDetails?.mpDomicile !== undefined ? (activeDetails?.mpDomicile ? "Yes" : "No") : (formData.mpDomicile || "No"))),
            mobile: formData.mobile || activeDetails?.mobileNo || "",
            email: formData.email || activeDetails?.emailId || "",
            password: passwords.create,
            confirmPassword: passwords.confirm,
            photoBase64: photoPreview ? photoPreview.split(',')[1] : "",
            signatureBase64: signaturePreview ? signaturePreview.split(',')[1] : ""
        };

        const success = await dispatch(submitRegistration(submitData));
        setSubmitting(false);

        if (success) {
            toast.success("Registration completed successfully!");
            markStepDone('submit');
            navigate('/');
        } else {
            toast.error(reduxError || "Registration failed");
        }
    };

    const isSubmitReady = otpVerified && photoFile && signatureFile && validatePasswords();

    if (!searchDone) return null;

    const getVal = (val1, val2) => val1 || val2 || '';

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* --- 1. Personal Details Section --- */}
            <div className="reveal-section">
                <SectionCard
                    title="Personal Details"
                    icon={FiUser}
                    subtitle="Fill in or verify your personal information"
                    unlocked={true}
                >
                    <form onSubmit={handleSendOtp}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Student Name *</label>
                                <input type="text" name="studentName" className={inputClass} value={getVal(formData.studentName, activeDetails?.studentName || activeDetails?.name)} onChange={handleChange} disabled={personalDone || !!(activeDetails?.studentName || activeDetails?.name)} />
                                {errors.studentName && <p className={errorClass}>{errors.studentName}</p>}
                            </div>
                            <div>
                                <label className={labelClass}>Father's Name *</label>
                                <input type="text" name="fatherName" className={inputClass} value={getVal(formData.fatherName, activeDetails?.fatherName || activeDetails?.parentName)} onChange={handleChange} disabled={personalDone || !!(activeDetails?.fatherName || activeDetails?.parentName)} />
                                {errors.fatherName && <p className={errorClass}>{errors.fatherName}</p>}
                            </div>
                            <div>
                                <label className={labelClass}>Mother's Name *</label>
                                <input type="text" name="motherName" className={inputClass} value={getVal(formData.motherName, activeDetails?.motherName)} onChange={handleChange} disabled={personalDone || !!activeDetails?.motherName} />
                                {errors.motherName && <p className={errorClass}>{errors.motherName}</p>}
                            </div>
                            <div>
                                <label className={labelClass}>Date of Birth *</label>
                                <input type="date" name="dob" className={inputClass} value={getVal(formData.dob, activeDetails?.dob || activeDetails?.dateOfBirth)} onChange={handleChange} disabled={personalDone || !!(activeDetails?.dob || activeDetails?.dateOfBirth)} />
                                {errors.dob && <p className={errorClass}>{errors.dob}</p>}
                            </div>
                            
                            <div>
                                <label className={labelClass}>Course *</label>
                                <input type="text" className={inputClass} value={getVal(formData.course, activeDetails?.courseName)} disabled />
                            </div>
                            <div>
                                <label className={labelClass}>Branch *</label>
                                <input type="text" className={inputClass} value={getVal(formData.branch, activeDetails?.branchName)} disabled />
                            </div>
                            <div>
                                <label className={labelClass}>Semester *</label>
                                <select name="semester" className={inputClass} value={getVal(formData.semester, activeDetails?.semesterCode || activeDetails?.sem)} onChange={handleChange} disabled={personalDone || !!(activeDetails?.semesterCode || activeDetails?.sem)}>
                                    <option value="">Select Semester</option>
                                    {SEMESTERS.map(sem => (
                                        <option key={sem} value={sem}>{sem}</option>
                                    ))}
                                </select>
                            </div>
                            
                            <div>
                                <label className={labelClass}>Gender *</label>
                                <select name="gender" className={inputClass} value={getVal(formData.gender, activeDetails?.gender)} onChange={handleChange} disabled={personalDone || !!activeDetails?.gender}>
                                    <option value="">Select Gender</option>
                                    {GENDERS.map(g => (
                                        <option key={g} value={g}>{g}</option>
                                    ))}
                                </select>
                                {errors.gender && <p className={errorClass}>{errors.gender}</p>}
                            </div>
                            
                            <div>
                                <label className={labelClass}>Category *</label>
                                <select name="category" className={inputClass} value={getVal(formData.category, activeDetails?.category)} onChange={handleChange} disabled={personalDone || !!activeDetails?.category}>
                                    <option value="">Select Category</option>
                                    {CATEGORIES.map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                                {errors.category && <p className={errorClass}>{errors.category}</p>}
                            </div>
                            
                            <div>
                                <label className={labelClass}>MP Domicile *</label>
                                <select name="mpDomicile" className={inputClass} value={getVal(formData.mpDomicile, activeDetails?.isMpDomicile ? 'Yes' : (activeDetails?.mpDomicile ? 'Yes' : 'No'))} onChange={handleChange} disabled={personalDone || activeDetails?.isMpDomicile !== undefined}>
                                    <option value="">Select Option</option>
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                                {errors.mpDomicile && <p className={errorClass}>{errors.mpDomicile}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Mobile Number *</label>
                                <input type="text" name="mobile" placeholder="10-digit mobile" maxLength={10} className={inputClass} value={getVal(formData.mobile, activeDetails?.mobileNo)} onChange={handleChange} disabled={personalDone || !!activeDetails?.mobileNo} />
                                {errors.mobile && <p className={errorClass}>{errors.mobile}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Email ID *</label>
                                <input type="email" name="email" placeholder="you@example.com" className={inputClass} value={getVal(formData.email, activeDetails?.emailId)} onChange={handleChange} disabled={personalDone || !!activeDetails?.emailId} />
                                {errors.email && <p className={errorClass}>{errors.email}</p>}
                            </div>
                        </div>

                        {!personalDone && (
                            <div className="flex gap-3 mt-6">
                                <ActionButton type="submit" disabled={personalLoading}>
                                    <FiCheckCircle size={15} />
                                    {personalLoading ? 'Sending Otp...' : 'Send Otp'}
                                </ActionButton>
                            </div>
                        )}
                        {personalDone && (
                            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 w-max">
                                <FiCheckCircle size={16} /> Personal Details Confirmed
                            </div>
                        )}
                    </form>
                </SectionCard>
            </div>

            {/* --- 2. OTP Verification Section --- */}
            {personalDone && (
                <div className="reveal-section" style={{ animationDelay: '100ms' }}>
                    <SectionCard
                        title="OTP Verification"
                        icon={FiShield}
                        subtitle="Enter the 6-digit code sent to your mobile and email"
                        unlocked={true}
                    >
                        <div className="flex flex-col gap-4 max-w-sm">
                            <InputWrapper>
                                <label className={labelClass}>Enter OTP *</label>
                                <input
                                    type="text"
                                    className={inputClass}
                                    placeholder="XXXXXX"
                                    maxLength={6}
                                    value={otpValue}
                                    onChange={(e) => {
                                        setOtpValue(e.target.value.replace(/\D/g, ''));
                                        setOtpError('');
                                    }}
                                    disabled={otpVerified || otpVerifying}
                                />
                                {otpError && <FieldError error={otpError} />}
                            </InputWrapper>
                            
                            {!otpVerified ? (
                                <ActionButton onClick={handleVerifyOtp} disabled={otpValue.length !== 6 || otpVerifying}>
                                    {otpVerifying ? <FiLoader className="animate-spin" /> : <FiCheckCircle size={15} />}
                                    {otpVerifying ? 'Verifying...' : 'Verify OTP'}
                                </ActionButton>
                            ) : (
                                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 w-max">
                                    <FiCheckCircle size={16} /> OTP Verified Successfully
                                </div>
                            )}
                        </div>
                    </SectionCard>
                </div>
            )}

            {/* --- 3. Account Creation Section --- */}
            {otpVerified && (
                <div className="reveal-section" style={{ animationDelay: '100ms' }}>
                    <SectionCard
                        title="Create Account"
                        icon={FiKey}
                        subtitle="Set up your password for future logins"
                        unlocked={true}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputWrapper>
                                <label className={labelClass}>Create Password *</label>
                                <div className="relative">
                                    <input
                                        type={showPass ? "text" : "password"}
                                        name="create"
                                        className={inputClass + " pr-10"}
                                        value={passwords.create}
                                        onChange={handlePasswordChange}
                                        onBlur={validatePasswords}
                                    />
                                    <button 
                                        type="button"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        onClick={() => setShowPass(!showPass)}
                                    >
                                        {showPass ? <FiEyeOff size={16}/> : <FiEye size={16}/>}
                                    </button>
                                </div>
                                {passErrors.create && <FieldError error={passErrors.create} />}
                                <p className="text-xs text-gray-500 mt-1">Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char</p>
                            </InputWrapper>

                            <InputWrapper>
                                <label className={labelClass}>Confirm Password *</label>
                                <div className="relative">
                                    <input
                                        type={showConfirm ? "text" : "password"}
                                        name="confirm"
                                        className={inputClass + " pr-10"}
                                        value={passwords.confirm}
                                        onChange={handlePasswordChange}
                                        onBlur={validatePasswords}
                                    />
                                    <button 
                                        type="button"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        onClick={() => setShowConfirm(!showConfirm)}
                                    >
                                        {showConfirm ? <FiEyeOff size={16}/> : <FiEye size={16}/>}
                                    </button>
                                </div>
                                {passErrors.confirm && <FieldError error={passErrors.confirm} />}
                            </InputWrapper>
                        </div>
                    </SectionCard>
                </div>
            )}

            {/* --- 4. Upload Documents Section --- */}
            {otpVerified && (
                <div className="reveal-section" style={{ animationDelay: '200ms' }}>
                    <SectionCard
                        title="Upload Documents"
                        icon={FiUpload}
                        subtitle="Upload your photo and signature (10 KB - 150 KB, JPG/PNG)"
                        unlocked={true}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <ImageUploadCard 
                                title="Passport Size Photograph"
                                description="Upload a clear, recent passport size photograph."
                                preview={photoPreview}
                                error={photoError}
                                onUpload={(e) => handleFileChange(e, 'photo')}
                                onClear={() => { setPhotoFile(null); setPhotoPreview(''); setPhotoError(''); }}
                                icon={FiCamera}
                            />
                            
                            <ImageUploadCard 
                                title="Signature Photograph"
                                description="Upload a clear photograph of your signature on white paper."
                                preview={signaturePreview}
                                error={signatureError}
                                onUpload={(e) => handleFileChange(e, 'signature')}
                                onClear={() => { setSignatureFile(null); setSignaturePreview(''); setSignatureError(''); }}
                                icon={FiCamera}
                            />
                        </div>
                    </SectionCard>
                </div>
            )}

            {/* --- 5. Complete Registration Section --- */}
            {otpVerified && (
                <div className="reveal-section pb-12 flex justify-end" style={{ animationDelay: '300ms' }}>
                    <button 
                        onClick={handleFinalSubmit}
                        disabled={!isSubmitReady || submitting}
                        className={`
                            px-8 py-3 rounded-xl font-bold text-lg flex items-center gap-2 shadow-lg transition-all
                            ${isSubmitReady && !submitting 
                                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:shadow-blue-500/25 hover:-translate-y-0.5' 
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'}
                        `}
                    >
                        {submitting ? <FiLoader className="animate-spin" size={20} /> : <FiCheckCircle size={20} />}
                        {submitting ? 'Submitting Registration...' : 'Complete Registration'}
                    </button>
                </div>
            )}

        </div>
    );
};

export default PersonalDetailsSection;