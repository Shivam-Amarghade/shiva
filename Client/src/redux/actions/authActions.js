import axios from "axios";

// Clear messages
export const CLEAR_AUTH_MESSAGES = 'CLEAR_AUTH_MESSAGES';
export const clearAuthMessages = () => ({ type: CLEAR_AUTH_MESSAGES });

export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';

export const LOGOUT_REQUEST = 'LOGOUT_REQUEST';
export const LOGOUT_SUCCESS = 'LOGOUT_SUCCESS';
export const LOGOUT_FAILURE = 'LOGOUT_FAILURE';

export const loginRequest = () => ({ type: LOGIN_REQUEST });
export const loginSuccess = (user) => ({ type: LOGIN_SUCCESS, payload: user });
export const loginFailure = (error) => ({ type: LOGIN_FAILURE, payload: error });

export const logoutRequest = () => ({ type: LOGOUT_REQUEST });
export const logoutSuccess = () => ({ type: LOGOUT_SUCCESS });
export const logoutFailure = (error) => ({ type: LOGOUT_FAILURE, payload: error });

// Forgot Password
export const FORGOT_PASSWORD_REQUEST = 'FORGOT_PASSWORD_REQUEST';
export const FORGOT_PASSWORD_SUCCESS = 'FORGOT_PASSWORD_SUCCESS';
export const FORGOT_PASSWORD_FAILURE = 'FORGOT_PASSWORD_FAILURE';

export const forgotPasswordRequest = (payload) => ({ type: FORGOT_PASSWORD_REQUEST, payload });
export const forgotPasswordSuccess = (data) => ({ type: FORGOT_PASSWORD_SUCCESS, payload: data });
export const forgotPasswordFailure = (error) => ({ type: FORGOT_PASSWORD_FAILURE, payload: error });

// Verify OTP
export const VERIFY_OTP_REQUEST = 'VERIFY_OTP_REQUEST';
export const VERIFY_OTP_SUCCESS = 'VERIFY_OTP_SUCCESS';
export const VERIFY_OTP_FAILURE = 'VERIFY_OTP_FAILURE';

export const verifyOtpRequest = (payload) => ({ type: VERIFY_OTP_REQUEST, payload });
export const verifyOtpSuccess = (data) => ({ type: VERIFY_OTP_SUCCESS, payload: data });
export const verifyOtpFailure = (error) => ({ type: VERIFY_OTP_FAILURE, payload: error });

// Reset Password
export const RESET_PASSWORD_REQUEST = 'RESET_PASSWORD_REQUEST';
export const RESET_PASSWORD_SUCCESS = 'RESET_PASSWORD_SUCCESS';
export const RESET_PASSWORD_FAILURE = 'RESET_PASSWORD_FAILURE';

export const resetPasswordRequest = (payload) => ({ type: RESET_PASSWORD_REQUEST, payload });
export const resetPasswordSuccess = (data) => ({ type: RESET_PASSWORD_SUCCESS, payload: data });
export const resetPasswordFailure = (error) => ({ type: RESET_PASSWORD_FAILURE, payload: error });

// Change Password
export const CHANGE_PASSWORD_REQUEST = 'CHANGE_PASSWORD_REQUEST';
export const CHANGE_PASSWORD_SUCCESS = 'CHANGE_PASSWORD_SUCCESS';
export const CHANGE_PASSWORD_FAILURE = 'CHANGE_PASSWORD_FAILURE';

export const changePasswordRequest = (payload) => ({ type: CHANGE_PASSWORD_REQUEST, payload });
export const changePasswordSuccess = (data) => ({ type: CHANGE_PASSWORD_SUCCESS, payload: data });
export const changePasswordFailure = (error) => ({ type: CHANGE_PASSWORD_FAILURE, payload: error });


// Async Thunks
export const login = (credentials) => {
    return async (dispatch) => {
        dispatch(loginRequest());
        try {
            const response = await axios.post('/api/auth/login', credentials);
            dispatch(loginSuccess(response.data));
        }
        catch (err) {
            dispatch(loginFailure(err.response?.data?.message || err.message));
        }
    }
}

export const forgotPassword = (username) => async (dispatch) => {
    dispatch(forgotPasswordRequest(username));
    try {
        const response = await axios.post('/api/auth/forgot-password', { username });
        dispatch(forgotPasswordSuccess(response.data));
        return true;
    } catch (err) {
        dispatch(forgotPasswordFailure(err.response?.data?.message || err.message));
        return false;
    }
}

export const verifyOtp = (data) => async (dispatch) => {
    dispatch(verifyOtpRequest(data));
    try {
        const response = await axios.post('/api/auth/verify-otp', data);
        dispatch(verifyOtpSuccess(response.data));
        return true;
    } catch (err) {
        dispatch(verifyOtpFailure(err.response?.data?.message || err.message));
        return false;
    }
}

export const resetPassword = (data) => async (dispatch) => {
    dispatch(resetPasswordRequest(data));
    try {
        const response = await axios.post('/api/auth/reset-password', data);
        dispatch(resetPasswordSuccess(response.data));
        return true;
    } catch (err) {
        dispatch(resetPasswordFailure(err.response?.data?.message || err.message));
        return false;
    }
}

export const changePassword = (data) => async (dispatch) => {
    dispatch(changePasswordRequest(data));
    try {
        const response = await axios.post('/api/auth/change-password', data);
        dispatch(changePasswordSuccess(response.data));
    } catch (err) {
        dispatch(changePasswordFailure(err.response?.data?.message || err.message));
    }
}
