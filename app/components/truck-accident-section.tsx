import React from "react";

import Image from "next/image";
import Truck from "@/public/images/commercial-wreck.png";

export default function TruckAccidentSection() {

  return (
    <div
      id="truck-wrecks"
      className="w-full h-screen flex flex-col items-start justify-end pt-24 relative"
    >
      <Image
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={Truck}
        alt="Truck Accident"
      />

      {/* <div className="w-full h-[300px] bg-gradient-to-b from-[rgb(0,0,0)] to-[rgba(0,0,0,0)] top-0 left-0 flex justify-between items-center z-10 absolute"></div> */}

      <div className="w-full flex flex-col xl:flex-row items-start z-20">
        <div className="w-full h-full xl:w-auto flex flex-col md:min-w-fit justify-center backdrop-blur-sm bg-[#061333] pl-4 md:pl-8 pr-4 md:pr-7 py-4 xl:border-r-[3px] border-b-[2px] xl:border-b-0 border-[#fff]">
          <h2 className="text-lg md:text-4xl md:text-nowrap mt-2 text-center xl:text-start">
            Specialize in 18 Wheeler <br />& Commercial Truck Wrecks
          </h2>
        </div>
        <div
          className="w-full gap-y-2 md:gap-y-1 2xl:gap-y-3 gap-x-2 times text-[#E9E9E9] backdrop-blur-sm text-sm md:text-lg xl:text-[20px] text-start lg:text-center py-5 px-4
          hidden xl:grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-4 xl:place-items-center bg-[rgba(0,0,0,0.3)]"
        >
          <p>Police Files (Body Cams)</p>
          <p>EMS File (911 Calls)</p>
          <p>Wrecker File</p>
          <p>Fire Department File</p>
          <p>Driver Motor Vehicle Records</p>
          <p>Criminal Records</p>
          <p>Cell Phone Logs</p>
          <p>FMCSA Company File</p>
          <p>Driver Wreck & Discipline History</p>
          <p>Safety Manuals</p>
          <p>Industry Standards</p>
          <p>Dash Videos & Telemetrics</p>
        </div>
      </div>

      {/* <div className="w-full h-[300px] bg-gradient-to-t from-[rgb(0,0,0)] to-[rgba(0,0,0,0)] bottom-0 left-0 flex justify-between items-center z-10 absolute"></div> */}
    </div>
  );
}
