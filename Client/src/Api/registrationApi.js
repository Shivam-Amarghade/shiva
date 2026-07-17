import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: BASE_URL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 15000,
});

// ── Student Search ──────────────────────────────────────────────
export const searchStudent = ({ collegeId, rollNumber, captcha }) =>
    api.get('/api/student/search', { params: { collegeId, rollNumber, captcha } });

// ── Uniqueness Checks ───────────────────────────────────────────
export const checkMobileUnique = (mobile) =>
    api.get('/api/check-mobile', { params: { mobile } });

export const checkEmailUnique = (email) =>
    api.get('/api/check-email', { params: { email } });

// ── OTP ─────────────────────────────────────────────────────────
export const sendOtp = ({ mobile, email }) =>
    api.post('/api/send-otp', { mobile, email });

export const verifyOtp = ({ mobile, otp }) =>
    api.post('/api/verify-otp', { mobile, otp });

// ── Final Registration ───────────────────────────────────────────
export const submitRegistration = (formData) =>
    api.post('/registration', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });

export default api;
