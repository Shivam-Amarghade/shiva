import {
    GET_COLLEGES_REQUEST, GET_COLLEGES_SUCCESS, GET_COLLEGES_FAILURE,
    GET_STUDENT_DETAILS_REQUEST, GET_STUDENT_DETAILS_SUCCESS, GET_STUDENT_DETAILS_FAILURE,
    SUBMIT_REGISTRATION_REQUEST, SUBMIT_REGISTRATION_SUCCESS, SUBMIT_REGISTRATION_FAILURE,
    GET_CAPTCHA_REQUEST, GET_CAPTCHA_SUCCESS, GET_CAPTCHA_FAILURE,
    GENERATE_OTP_REQUEST, GENERATE_OTP_SUCCESS, GENERATE_OTP_FAILURE,
    VERIFY_OTP_REQUEST, VERIFY_OTP_SUCCESS, VERIFY_OTP_FAILURE,
    CLEAR_REGISTRATION_MESSAGES
} from "../actions/RegistrationActions";

const initialState = {
    loading: false,
    colleges: [],
    studentDetails: null,
    captchaImage: null, // to store captcha blob or base64
    otpSent: false,
    otpVerified: false,
    error: null,
    successMessage: null
};

export const registrationReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_COLLEGES_REQUEST:
        case GET_STUDENT_DETAILS_REQUEST:
        case SUBMIT_REGISTRATION_REQUEST:
        case GET_CAPTCHA_REQUEST:
        case GENERATE_OTP_REQUEST:
        case VERIFY_OTP_REQUEST:
            return { ...state, loading: true, error: null, successMessage: null };

        case GET_COLLEGES_SUCCESS:
            return { ...state, loading: false, colleges: action.payload.data || action.payload };

        case GET_STUDENT_DETAILS_SUCCESS:
            return { ...state, loading: false, studentDetails: action.payload };

        case GET_CAPTCHA_SUCCESS:
            return { ...state, loading: false, captchaImage: action.payload };

        case GENERATE_OTP_SUCCESS:
            return { ...state, loading: false, otpSent: true, successMessage: action.payload.message || "OTP generated" };

        case VERIFY_OTP_SUCCESS:
            return { ...state, loading: false, otpVerified: true, successMessage: action.payload.message || "OTP verified" };

        case SUBMIT_REGISTRATION_SUCCESS:
            return { ...state, loading: false, successMessage: action.payload.message || "Registration successful" };

        case GET_COLLEGES_FAILURE:
        case GET_STUDENT_DETAILS_FAILURE:
        case SUBMIT_REGISTRATION_FAILURE:
        case GET_CAPTCHA_FAILURE:
        case GENERATE_OTP_FAILURE:
        case VERIFY_OTP_FAILURE:
            return { ...state, loading: false, error: action.payload };

        case CLEAR_REGISTRATION_MESSAGES:
            return { ...state, error: null, successMessage: null };

        default:
            return state;
    }
};

export default registrationReducer;

