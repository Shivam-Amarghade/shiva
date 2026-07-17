import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { FiSearch, FiUser, FiFileText, FiRefreshCw, FiShield, FiCheckCircle } from 'react-icons/fi';
import { SectionCard, InputWrapper, StyledSelect, StyledInput, FieldError, SkeletonField, ActionButton } from './RegistrationUI';
import { getColleges, getCaptcha, getStudentDetails } from '../../../redux/actions/RegistrationActions';

const StudentSearchSection = () => {
    const { registrationData, updateRegistrationData, completedSteps, markStepDone } = useOutletContext();
    const searchDone = completedSteps.search;
    
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { colleges, loading: searchLoading, captchaImage, studentDetails, error } = useSelector(state => state.registration);

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            college: registrationData?.college || '',
            rollNumber: registrationData?.rollNumber || '',
            captcha: ''
        }
    });

    const captchaRef = useRef(null);

    useEffect(() => {
        if (!colleges || colleges.length === 0) {
            dispatch(getColleges());
        }
        dispatch(getCaptcha());
    }, [dispatch]);

    useEffect(() => {
        if (captchaImage && captchaRef.current) {
            const ctx = captchaRef.current.getContext('2d');
            const img = new Image();
            img.onload = () => {
                ctx.clearRect(0, 0, captchaRef.current.width, captchaRef.current.height);
                ctx.drawImage(img, 0, 0, captchaRef.current.width, captchaRef.current.height);
            };
            
            // Extract the base64 string from the payload in case it's wrapped in an object
            let base64Str = '';
            if (typeof captchaImage === 'string') {
                base64Str = captchaImage;
            } else if (captchaImage?.data?.captchaImage) {
                base64Str = captchaImage.data.captchaImage;
            } else if (captchaImage?.captchaImage) {
                base64Str = captchaImage.captchaImage;
            } else if (typeof captchaImage === 'object') {
                // Check common C# and JS keys
                const possibleKeys = ['image', 'captcha', 'CaptchaImage', 'Image', 'Base64', 'base64', 'data', 'Data'];
                for (const key of possibleKeys) {
                    if (captchaImage[key] && typeof captchaImage[key] === 'string') {
                        base64Str = captchaImage[key];
                        break;
                    }
                }
            }

            if (base64Str && base64Str !== '[object Object]') {
                // Prevent duplicate data URL prefix if backend already includes it
                img.src = base64Str.startsWith('data:image') ? base64Str : `data:image/png;base64,${base64Str}`;
            } else {
                console.error("Could not extract base64 string from captcha response:", captchaImage);
            }
        }
    }, [captchaImage]);

    const refreshCaptcha = () => {
        dispatch(getCaptcha());
    };

    const onSearch = async (data) => {
        // Map form fields exactly to backend expected property names
        const payload = {
            rollNo: data.rollNumber,
            collegeCode: data.college
        };
        const result = await dispatch(getStudentDetails(payload));
        if (result) {
            // result contains the fetched API data. Save it to registrationData (sessionStorage)
            updateRegistrationData({ 
                college: data.college, 
                rollNumber: data.rollNumber,
                ...result 
            });
            markStepDone('search');
            navigate('/student-registration/personal');
        } else {
            refreshCaptcha();
        }
    };

    return (
        <div className="mb-6 max-w-2xl mx-auto w-full shadow-lg rounded-2xl">
            <SectionCard
                title="Student Search"
                icon={FiSearch}
                subtitle="Find your student record using college and roll number"
                unlocked={!searchDone}
                disabled={false}
            >
                <form onSubmit={handleSubmit(onSearch)}>
                    <div className="flex flex-col gap-5">
                        <InputWrapper label="College" required>
                            <StyledSelect icon={FiUser} error={errors.college} {...register('college', { required: "College is required" })} defaultValue="" className="py-3 text-base">
                                <option value="" disabled>Select College</option>
                                {colleges?.map(c => <option key={c.collegeCode || c._id} value={c.collegeCode || c.collegeName}>{c.collegeName}</option>)}
                            </StyledSelect>
                            <FieldError msg={errors.college?.message} />
                        </InputWrapper>

                        <InputWrapper label="Roll Number" required>
                            <StyledInput icon={FiFileText} placeholder="Enter Roll Number" error={errors.rollNumber} {...register('rollNumber', { required: "Roll Number is required" })} className="py-3 text-base" />
                            <FieldError msg={errors.rollNumber?.message} />
                        </InputWrapper>

                        <InputWrapper label="Enter Captcha" required>
                            <div className="flex gap-3 items-center mb-2">
                                <canvas ref={captchaRef} width={200} height={60} className="rounded-xl flex-shrink-0" style={{ border: '2px solid #d1d5db', backgroundColor: '#f9fafb' }} />
                                <button type="button" onClick={refreshCaptcha}
                                    className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border text-emerald-600 hover:bg-emerald-50 transition shadow-sm"
                                    style={{ borderColor: '#10b981' }} title="Refresh Captcha">
                                    <FiRefreshCw size={18} />
                                </button>
                            </div>
                            <StyledInput icon={FiShield} placeholder="Type captcha here" error={errors.captcha} {...register('captcha', { required: "Captcha is required" })} className="py-3 text-base" />
                            <FieldError msg={errors.captcha?.message || error} />
                        </InputWrapper>
                    </div>

                    {isSubmitting && !studentDetails && (
                        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
                            {Array(6).fill(0).map((_, i) => <SkeletonField key={i} />)}
                        </div>
                    )}
                    {searchDone && studentDetails && (
                        <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
                            <FiCheckCircle size={22} className="text-emerald-600 flex-shrink-0" />
                            <div>
                                <p className="font-semibold text-emerald-800 text-sm">Student Record Found</p>
                                <p className="text-xs text-emerald-700 mt-0.5">{studentDetails.studentName || 'Student'}</p>
                            </div>
                        </div>
                    )}

                    <div className="flex gap-3 mt-5 flex-wrap">
                        <ActionButton type="submit" loading={isSubmitting} disabled={searchDone}>
                            <FiSearch size={15} />
                            {searchDone ? 'Student Found' : 'Show Student'}
                        </ActionButton>
                        {searchDone && (
                            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200">
                                <FiCheckCircle size={13} /> Search Complete
                            </span>
                        )}
                    </div>
                </form>
            </SectionCard>
        </div>
    );
};

export default StudentSearchSection;
