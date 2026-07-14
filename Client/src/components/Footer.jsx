import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchServerDetails } from "../redux/actions/homeActions";
import mpoFooter from "../assets/images/MPO_footer.png";
import newMpoLogo from "../assets/images/newmponlinelogo.png";
import ServerInfo from "./ServerInfo";
function Footer() {
    return <footer className="fixed bottom-0 left-0 w-full h-8 flex items-center justify-center border-t z-50"
        style={{ backgroundColor: '#1E293B', borderColor: '#E2E8F0' }}>
        <div className="flex items-center gap-1 sm:gap-2 text-white text-[10px] sm:text-xs font-medium">
            <span>POWERED BY</span>

            <img
                src={mpoFooter}
                alt="MPOnline Limited"
                className="h-4 sm:h-5 object-contain"
            />
        </div>

        <div className="hidden sm:block absolute right-2">
            <div className="bg-[#e67e22] text-white text-[11px] px-2 py-[2px] rounded">
                <ServerInfo />
            </div>
        </div>
    </footer>
}

export default Footer;