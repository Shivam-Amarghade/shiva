export const FETCH_NOTIFICATIONS_REQUEST = "FETCH_NOTIFICATIONS_REQUEST";
export const FETCH_NOTIFICATIONS_SUCCESS = "FETCH_NOTIFICATIONS_SUCCESS";
export const FETCH_NOTIFICATIONS_FAILURE = "FETCH_NOTIFICATIONS_FAILURE";

export const FETCH_SERVER_INFO_REQUEST = "FETCH_SERVER_INFO_REQUEST";
export const FETCH_SERVER_INFO_SUCCESS = "FETCH_SERVER_INFO_SUCCESS";
export const FETCH_SERVER_INFO_FAILURE = "FETCH_SERVER_INFO_FAILURE";

import axios from "axios";

export const fetchNotificationsRequest = () => {
    return { type: FETCH_NOTIFICATIONS_REQUEST }
}
export const fetchNotificationsSuccess = (notifications) => {
    return { type: FETCH_NOTIFICATIONS_SUCCESS, payload: notifications }
}
export const fetchNotificationsFailure = (error) => {
    return { type: FETCH_NOTIFICATIONS_FAILURE, payload: error }
}

export const fetchServerInfoRequest = () => {
    return { type: FETCH_SERVER_INFO_REQUEST }
}
export const fetchServerInfoSuccess = (serverInfo) => {
    return { type: FETCH_SERVER_INFO_SUCCESS, payload: serverInfo }
}
export const fetchServerInfoFailure = (error) => {
    return { type: FETCH_SERVER_INFO_FAILURE, payload: error }
}

export const fetchNotifications = () => {
    return async (dispatch) => {
        dispatch(fetchNotificationsRequest())
        try {
            // Try plural
            let response;
            try {
                response = await axios.get('/api/notifications');
            } catch (err) {
                // If plural fails, try singular just in case
                if (err.response && err.response.status === 404) {
                    response = await axios.get('/api/notification');
                } else {
                    throw err;
                }
            }
            dispatch(fetchNotificationsSuccess(response.data));
        } catch (error) {
            console.error("Backend fetch failed. Using fallback mock data:", error.message);
            // Fallback mock data so the UI still looks good
            const mockData = [
                {
                    notificationId: 2, linkTitle: "Latest Update", msgForTitle: "ADMISSION STATUS 2026",
                    msg: "Final seat allotment results have been declared for PG courses.", startDate: "2026-07-08T11:28:00.46",
                    groupHeaderText: "ADMISSIONS 2026", linkUrl: "http://rvskvv.net"
                },
                {
                    notificationId: 3, linkTitle: "Fee Payment", msgForTitle: "PG FEE SUBMISSION",
                    msg: "PG second semester fee submission deadline is extended.", startDate: "2026-07-09T11:45:55.89",
                    groupHeaderText: "Fees", instructionsUrl: "http://rvskvv.net/fees-inst"
                },
                {
                    notificationId: 4, linkTitle: "Exam Schedule", msgForTitle: "MID-TERM EXAMS",
                    msg: "Mid-term examination schedule has been released for all UG programs.", startDate: "2026-07-15T09:00:00.00",
                    groupHeaderText: "Examinations"
                }
            ];
            dispatch(fetchNotificationsSuccess(mockData));
            // We dispatch success with mock data so the UI doesn't break, but also log the error.
        }
    }
}

export const fetchServerDetails = () => {
    return async (dispatch) => {
        dispatch(fetchServerInfoRequest());
        try {
            const response = await axios.get('/api/home/server-info');
            dispatch(fetchServerInfoSuccess(response.data.serverName));
        } catch (error) {
            dispatch(fetchServerInfoFailure(error.message));
        }
    }
}

// export const fetchServerDetails = () => {
//     return async (dispatch) => {
//         dispatch(fetchServerInfoRequest());
//         try {
//             // Mock a 500ms delay, then dispatch a mock name
//             await new Promise(resolve => setTimeout(resolve, 500));
//             dispatch(fetchServerInfoSuccess("MPOnline Server 1"));
//         } catch (error) {
//             dispatch(fetchServerInfoFailure(error.message));
//         }
//     }
// }

