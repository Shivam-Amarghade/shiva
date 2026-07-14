import { combineReducers } from "redux";
import homeReducer from "./homeReducer";
import authReducer from "./authReducer";
import roleReducer from "./roleReducer";
const rootReducer = combineReducers({
    auth: authReducer,
    home: homeReducer,
    role: roleReducer,
})



export default rootReducer;