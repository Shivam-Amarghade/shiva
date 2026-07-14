import axios from 'axios';

export const Role_REQUEST = 'Role_REQUEST';
export const Role_SUCCESS = 'Role_SUCCESS';
export const Role_FAILURE = 'Role_FAILURE';


function fetchRoleRequest() {
    return { type: Role_REQUEST }
}

function fetchRoleSuccess(Roles) {
    return { type: Role_SUCCESS, payload: Roles }
}

function fetchRoleFailure(Error) {
    return {
        type: Role_FAILURE, payload: Error,
    }
}


export const fetchRole = () => {
    return async (dispatch) => {
        dispatch(fetchRoleRequest())
        try {
            const response = await axios.get('/api/roles');
            dispatch(fetchRoleSuccess(response.data.data));
        } catch (error) {
            dispatch(fetchRoleFailure(error.message));
        }
    }
}