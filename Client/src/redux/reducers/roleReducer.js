import { Role_FAILURE, Role_REQUEST, Role_SUCCESS } from "../actions/RoleAction"


const initial_state = {
    roles: [],
    error: null,
    loading: false,
}


const roleReducer = (state = initial_state, action) => {
    switch (action.type) {
        case Role_FAILURE: {
            return {
                ...state,
                error: action.payload,
                loading: false
            }
        }
        case Role_REQUEST: {
            return {
                ...state,
                loading: true,
                error: null
            }
        }
        case Role_SUCCESS: {
            return {
                ...state,
                loading: false,
                roles: action.payload
            }
        }
        default:
            return state;
    }
}

export default roleReducer;