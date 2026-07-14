import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchServerDetails } from "../redux/actions/homeActions";

const ServerInfo = () => {
    const dispatch = useDispatch();
    const serverName = useSelector((state) => state.home.serverName);
    // console.log(serverName);
    // Fetch the server details on mount
    // useEffect(() => {
    //     dispatch(fetchServerDetails());
    // }, [dispatch]);

    return (
        <div className="server_name z-50">
            {serverName}
        </div>
    );
};

export default ServerInfo;
