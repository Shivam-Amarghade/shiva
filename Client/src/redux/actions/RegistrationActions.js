import axios from 'axios';

export const GET_COLLEGES_REQUEST = 'GET_COLLEGES_REQUEST';
export const GET_COLLEGES_SUCCESS = 'GET_COLLEGES_SUCCESS';
export const GET_COLLEGES_FAILURE = 'GET_COLLEGES_FAILURE';

export const GET_STUDENT_DETAILS_REQUEST = 'GET_STUDENT_DETAILS_REQUEST';
export const GET_STUDENT_DETAILS_SUCCESS = 'GET_STUDENT_DETAILS_SUCCESS';
export const GET_STUDENT_DETAILS_FAILURE = 'GET_STUDENT_DETAILS_FAILURE';

export const SUBMIT_REGISTRATION_REQUEST = 'SUBMIT_REGISTRATION_REQUEST';
export const SUBMIT_REGISTRATION_SUCCESS = 'SUBMIT_REGISTRATION_SUCCESS';
export const SUBMIT_REGISTRATION_FAILURE = 'SUBMIT_REGISTRATION_FAILURE';

export const GET_CAPTCHA_REQUEST = 'GET_CAPTCHA_REQUEST';
export const GET_CAPTCHA_SUCCESS = 'GET_CAPTCHA_SUCCESS';
export const GET_CAPTCHA_FAILURE = 'GET_CAPTCHA_FAILURE';

export const GENERATE_OTP_REQUEST = 'GENERATE_OTP_REQUEST';
export const GENERATE_OTP_SUCCESS = 'GENERATE_OTP_SUCCESS';
export const GENERATE_OTP_FAILURE = 'GENERATE_OTP_FAILURE';

export const VERIFY_OTP_REQUEST = 'VERIFY_OTP_REQUEST';
export const VERIFY_OTP_SUCCESS = 'VERIFY_OTP_SUCCESS';
export const VERIFY_OTP_FAILURE = 'VERIFY_OTP_FAILURE';

export const CLEAR_REGISTRATION_MESSAGES = 'CLEAR_REGISTRATION_MESSAGES';

export const getColleges = () => async (dispatch) => {
    dispatch({ type: GET_COLLEGES_REQUEST });
    try {
        const response = await axios.get("/api/Registration/colleges");
        dispatch({ type: GET_COLLEGES_SUCCESS, payload: response.data });
    } catch (error) {
        dispatch({ type: GET_COLLEGES_FAILURE, payload: error.response?.data?.message || error.message });
    }
};

export const getStudentDetails = (data) => async (dispatch) => {
    dispatch({ type: GET_STUDENT_DETAILS_REQUEST });
    try {
        const response = await axios.post("/api/Registration/GetStudentDetails", data);
        // The API wraps the response in { data: ... }, so we unwrap it
        console.log("form data", response);
        const responseData = response.data.data || response.data;
        dispatch({ type: GET_STUDENT_DETAILS_SUCCESS, payload: responseData });
        return responseData;
    } catch (error) {
        dispatch({ type: GET_STUDENT_DETAILS_FAILURE, payload: error.response?.data?.message || error.message });
        return false;
    }
};

export const getCaptcha = () => async (dispatch) => {
    dispatch({ type: GET_CAPTCHA_REQUEST });
    try {
        const response = await axios.get("/api/Captcha");

        dispatch({ type: GET_CAPTCHA_SUCCESS, payload: response.data });
        return response.data;
    } catch (error) {
        dispatch({ type: GET_CAPTCHA_FAILURE, payload: error.response?.data?.message || error.message });
        return null;
    }
};

export const generateOtp = (data) => async (dispatch) => {
    dispatch({ type: GENERATE_OTP_REQUEST });
    try {
        const response = await axios.post("/api/auth/generate-otp", data);
        dispatch({ type: GENERATE_OTP_SUCCESS, payload: response.data });
        return true;
    } catch (error) {
        dispatch({ type: GENERATE_OTP_FAILURE, payload: error.response?.data?.message || error.message });
        return false;
    }
};

export const verifyOtp = (data) => async (dispatch) => {
    dispatch({ type: VERIFY_OTP_REQUEST });
    try {
        const response = await axios.post("/api/auth/verify-otp", data);
        dispatch({ type: VERIFY_OTP_SUCCESS, payload: response.data });
        return true;
    } catch (error) {
        dispatch({ type: VERIFY_OTP_FAILURE, payload: error.response?.data?.message || error.message });
        return false;
    }
};

export const submitRegistration = (data) => async (dispatch) => {
    dispatch({ type: SUBMIT_REGISTRATION_REQUEST });
    try {
        const response = await axios.post("/api/Registration/SubmitRegistration", data);
        dispatch({ type: SUBMIT_REGISTRATION_SUCCESS, payload: response.data });
        return true;
    } catch (error) {
        dispatch({ type: SUBMIT_REGISTRATION_FAILURE, payload: error.response?.data?.message || error.message });
        return false;
    }
};

export const clearMessages = () => (dispatch) => {
    dispatch({ type: CLEAR_REGISTRATION_MESSAGES });
};
