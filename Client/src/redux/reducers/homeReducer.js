import {
    FETCH_NOTIFICATIONS_REQUEST,
    FETCH_NOTIFICATIONS_SUCCESS,
    FETCH_NOTIFICATIONS_FAILURE,
    FETCH_SERVER_INFO_REQUEST,
    FETCH_SERVER_INFO_SUCCESS,
    FETCH_SERVER_INFO_FAILURE,

} from "../actions/homeActions";



const initial_state = {
    serverName: "MPOnline",
    notifications: [],
    loading: false,
    error: null

}


const homeReducer = (state = initial_state, action) => {
    switch (action.type) {
        case FETCH_NOTIFICATIONS_REQUEST:
        case FETCH_SERVER_INFO_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            }
        case FETCH_NOTIFICATIONS_SUCCESS:
            return {
                ...state,
                loading: false,
                notifications: action.payload
            }
        case FETCH_SERVER_INFO_SUCCESS:
            return {
                ...state,
                loading: false,
                serverName: action.payload
            }
        case FETCH_NOTIFICATIONS_FAILURE:
        case FETCH_SERVER_INFO_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        default:
            return state;
    }
}

export default homeReducer;