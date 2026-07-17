import { combineReducers } from "redux";
import homeReducer from "./homeReducer";
import authReducer from "./authReducer";
import roleReducer from "./roleReducer";
import registrationReducer from "./registrationReduce";

const rootReducer = combineReducers({
    auth: authReducer,
    home: homeReducer,
    role: roleReducer,
    registration: registrationReducer,
});

export default rootReducer;
