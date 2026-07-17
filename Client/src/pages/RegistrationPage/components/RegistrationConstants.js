import * as yup from 'yup';



export const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'];
export const GENDERS = ['Male', 'Female', 'Other'];
export const SEMESTERS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];

export const STEPS = [
    { id: 1, label: 'Student Search' },
    { id: 2, label: 'Personal Details' },
    { id: 3, label: 'OTP Verification' },
    { id: 4, label: 'Account Setup' },
    { id: 5, label: 'Upload Documents' },
    { id: 6, label: 'Submit' },
];

export const searchSchema = yup.object({
    college: yup.string().required('College is required'),
    rollNumber: yup.string().required('Roll number is required'),
    captcha: yup.string().required('Captcha is required'),
});

export const personalSchema = yup.object({
    studentName: yup.string().required('Student name is required'),
    fatherName: yup.string().required('Father name is required'),
    motherName: yup.string().required('Mother name is required'),
    dob: yup.string().required('Date of birth is required'),
    gender: yup.string().required('Gender is required'),
    category: yup.string().required('Category is required'),
    mpDomicile: yup.string().required('MP Domicile is required'),
    mobile: yup.string()
        .required('Mobile number is required')
        .matches(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
    email: yup.string()
        .required('Email is required')
        .email('Enter a valid email address'),
});

export const credentialsSchema = yup.object({
    userId: yup.string().required('User ID is required').min(6, 'Min 6 characters'),
    password: yup.string()
        .required('Password is required')
        .min(8, 'Min 8 characters')
        .matches(/[A-Z]/, 'Must contain uppercase letter')
        .matches(/[a-z]/, 'Must contain lowercase letter')
        .matches(/[0-9]/, 'Must contain number')
        .matches(/[^A-Za-z0-9]/, 'Must contain special character'),
    confirmPassword: yup.string()
        .required('Confirm password is required')
        .oneOf([yup.ref('password')], 'Passwords must match'),
});

export const generateCaptchaText = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

export const drawCaptcha = (canvas, text) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f0fdf4';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(Math.random() * 180, Math.random() * 60);
        ctx.lineTo(Math.random() * 180, Math.random() * 60);
        ctx.strokeStyle = `rgba(22,101,52,${Math.random() * 0.3 + 0.1})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
    for (let i = 0; i < 30; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * 180, Math.random() * 60, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(16,185,129,${Math.random() * 0.5})`;
        ctx.fill();
    }
    const colors = ['#166534', '#065f46', '#047857', '#10b981'];
    for (let i = 0; i < text.length; i++) {
        ctx.save();
        ctx.font = `bold ${26 + Math.random() * 6}px Arial`;
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        ctx.translate(18 + i * 27, 40 + (Math.random() * 8 - 4));
        ctx.rotate((Math.random() - 0.5) * 0.4);
        ctx.fillText(text[i], 0, 0);
        ctx.restore();
    }
};
