"use client";
import React, { useState } from "react";
import { IoPlay } from "react-icons/io5";
import {
  IoVolumeMuteOutline,
  IoVolumeHighOutline,
  IoExpand,
} from "react-icons/io5";
import styles from "@/styles/faqSection.module.css";

export default function ATrackRecord() {
  const [showVideo, setShowVideo] = useState(false);
  const [soundOn, setSoundOn] = React.useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const handleFullscreen = () => {
    const video = videoRef.current;

    if (video) {
      if (!document.fullscreenElement) {
        video.requestFullscreen();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div
      id="testimonials"
      className="w-full h-screen flex flex-col items-center pt-24 relative px-4 md:px-0"
    >
      <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover object-top z-[5]"
        src="https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/Morrell+Law+Firm+_+Client+Testimonial.mp4"
        poster="https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/morrell-poster-2.webp"
        playsInline
        autoPlay
        controls
        loop
        muted={!soundOn}
      />

      <div className="absolute bottom-[210px] xs:bottom-[200px] sm:bottom-[80px] right-6 z-20 flex flex-col gap-2">
        <button className="hidden lg:block pointer-events-auto" onClick={handleFullscreen}>
          <IoExpand className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
        </button>
        <button onClick={() => setSoundOn((prev) => !prev)}>
          {soundOn ? (
            <IoVolumeHighOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
          ) : (
            <IoVolumeMuteOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
          )}
        </button>
      </div>

      <div className="w-full h-[300px] bg-gradient-to-b from-[rgb(16,16,16)] to-[rgba(16,16,16,0)] top-0 left-0 flex justify-between items-center z-[15] absolute"></div>

      <div className="absolute bottom-[60px] left-0 z-[15] w-full flex flex-col items-center gap-4 md:gap-6 px-5">
        {/* {!showVideo && (
          <button className={styles.button} onClick={() => setShowVideo(true)}>
            WATCH VIDEO <IoPlay className="text-base ml-2" />
          </button>
        )} */}
        <h3 className="times text-xl">Deborah Landin Testimonial</h3>
        <h2 className="text-3xl text-center md:text-4xl mb-4 lg:mb-0">
          A Track Record of Winning Cases
        </h2>
      </div>

      {/* <div className="cursor-pointer text-sm lg:text-md absolute bottom-0 lg:right-0 z-20 flex justify-center items-center lg:mr-6 gap-2 pb-12">
        <h4 className="mt-1">SEE MORE TESTIMONIALS</h4>
        <FaAngleRight />
      </div> */}
    </div>
  );
}
