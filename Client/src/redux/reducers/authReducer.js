import {
    LOGIN_FAILURE, LOGIN_SUCCESS, LOGIN_REQUEST,
    LOGOUT_FAILURE, LOGOUT_SUCCESS, LOGOUT_REQUEST,
    FORGOT_PASSWORD_REQUEST, FORGOT_PASSWORD_SUCCESS, FORGOT_PASSWORD_FAILURE,
    VERIFY_OTP_REQUEST, VERIFY_OTP_SUCCESS, VERIFY_OTP_FAILURE,
    RESET_PASSWORD_REQUEST, RESET_PASSWORD_SUCCESS, RESET_PASSWORD_FAILURE,
    CHANGE_PASSWORD_REQUEST, CHANGE_PASSWORD_SUCCESS, CHANGE_PASSWORD_FAILURE,
    CLEAR_AUTH_MESSAGES
} from "../actions/authActions";

const initial_state = {
    isAuthenticated: false,
    loading: false,
    user: null,
    error: null,
    successMessage: null
}

export const authReducer = (state = initial_state, action) => {
    switch (action.type) {
        case LOGIN_REQUEST:
        case LOGOUT_REQUEST:
        case FORGOT_PASSWORD_REQUEST:
        case VERIFY_OTP_REQUEST:
        case RESET_PASSWORD_REQUEST:
        case CHANGE_PASSWORD_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
                successMessage: null
            }

        case LOGIN_SUCCESS:
            return {
                ...state,
                user: action.payload,
                loading: false,
                isAuthenticated: true
            }

        case LOGOUT_SUCCESS:
            return {
                ...initial_state
            }

        case FORGOT_PASSWORD_SUCCESS:
        case VERIFY_OTP_SUCCESS:
        case RESET_PASSWORD_SUCCESS:
        case CHANGE_PASSWORD_SUCCESS:
            return {
                ...state,
                loading: false,
                successMessage: action.payload.message || 'Operation successful',
                error: null
            }

        case LOGIN_FAILURE:
        case LOGOUT_FAILURE:
        case FORGOT_PASSWORD_FAILURE:
        case VERIFY_OTP_FAILURE:
        case RESET_PASSWORD_FAILURE:
        case CHANGE_PASSWORD_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
                successMessage: null,
                user: state.user,
                isAuthenticated: state.isAuthenticated
            }

        case CLEAR_AUTH_MESSAGES:
            return {
                ...state,
                error: null,
                successMessage: null
            }

        default:
            return state;
    }
}

export default authReducer;