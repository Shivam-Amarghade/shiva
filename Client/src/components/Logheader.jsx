import React from 'react';
import collegeLog from "../assets/images/rvskvvLogo.png";
import logo from "../assets/images/newmponlinelogo.png";

function Logheader() {
    return <>
        <div className="bg-white py-4 px-6 shadow-sm  relative flex justify-between items-center">
            <img src={collegeLog} alt="RVSKVV Logo" className="h-20 object-contain" />
            <img src={logo} alt="RVSKVV Logo" className="h-20 object-contain" />

        </div>
    </>
}
export default Logheader;