"use client";

import React from "react";
import {
  IoVolumeMuteOutline,
  IoVolumeHighOutline,
  IoExpand,
} from "react-icons/io5";

import styles from "@/styles/faqCarousel.module.css";

export default function DeborahLandin() {
  const [soundOn, setSoundOn] = React.useState(false);

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.querySelector("video")?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="flex flex-col">
      <div className="relative w-full h-[100vh]">
        <video
          className="w-full h-full object-cover absolute top-0 left-0 object-top"
          src="https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/Morrell+Law+Firm+_+Client+Testimonial.mp4"
          poster="https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/morrell-poster-2.webp"
          playsInline
          autoPlay
          loop
          controls
          muted={!soundOn}
        />

        <div className="w-full absolute bottom-40 lg:bottom-24 left-0 flex flex-col lg:flex-row justify-between items-end z-20 gap-4 pointer-events-none">
          <div className="hidden lg:flex flex-col gap-2 absolute bottom-[64px] lg:bottom-[10px] right-6 z-20">
            <button className="pointer-events-auto" onClick={handleFullscreen}>
              <IoExpand className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
            </button>
            <button
              className="pointer-events-auto"
              onClick={() => setSoundOn((prev) => !prev)}
            >
              {soundOn ? (
                <IoVolumeHighOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
              ) : (
                <IoVolumeMuteOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
              )}
            </button>
          </div>

          <div className="relative lg:hidden -bottom-16 left-0 w-full flex justify-center pointer-events-auto">
            <div className="absolute bottom-[64px] lg:bottom-[140px] right-4 z-20 flex flex-col items-end gap-2">
              <button onClick={() => setSoundOn((prev) => !prev)}>
                {soundOn ? (
                  <IoVolumeHighOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
                ) : (
                  <IoVolumeMuteOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex max-w-[950px] w-full md:max-w-[980px] pointer-events-none">
        <div className="flex flex-col md:flex-col w-full md:min-w-fit justify-center bg-[#061333] pl-4 md:pl-20 pr-4 md:pr-7 py-4 border-r-[3px] border-[#fff] pointer-events-none">
          <div className="flex flex-wrap flex-row md:flex-col items-center md:items-start gap-1 md:gap-0 justify-center w-full">
            <h2 className="text-lg sm:text-xl md:text-4xl md:text-nowrap text-center md:text-left times pointer-events-none capitalize">
              Deborah Landin:
            </h2>
            <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl md:text-nowrap text-center md:text-left times pointer-events-none capitalize">
              Commercial Truck Wreck Victim
            </h3>
          </div>
        </div>
        <div className="times text-md md:text-lg text-[#E9E9E9] hidden md:flex backdrop-blur-sm bg-gradient-to-r from-[rgba(0,0,0,0.50)] to-[rgba(0,0,0,0)] pl-7 py-3 pr-7 items-center pointer-events-none">
          <p className="pointer-events-none">
            Deborah Landin is driving in the rain on I-10 to pick up a
            prescription when she is suddenly slammed into by a large box truck.
            Strapped to a EMS backboard she is rushed to the hospital.
          </p>
        </div>
      </div>
    </div>
  );
}
