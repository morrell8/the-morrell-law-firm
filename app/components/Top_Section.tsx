"use client";

declare global {
  interface HTMLVideoElement {
    webkitEnterFullscreen?: () => void;
  }
}

import React, { useRef, useEffect, useState } from "react";

// Components
import { EmblaOptionsType } from "embla-carousel";
import SliderDefault from "./global/slider-default";

// Icons
import { BsChevronCompactDown } from "react-icons/bs";
import { IoVolumeMuteOutline } from "react-icons/io5";
import { IoVolumeHighOutline } from "react-icons/io5";
import { IoExpand } from "react-icons/io5";

// Images
import Image from "next/image";
import super_lawyer from "@/public/images/super-lawyers-logo.png";
import nbc_news from "@/public/images/nbc-news.png";
import verdictsearch from "@/public/images/verdictsearch.png";
import Forbes from "@/public/images/forbes.svg";
import Wsj from "@/public/images/wsj.svg";

export default function Top_Section() {
  const [soundOn, setSoundOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const OPTIONS: EmblaOptionsType = { loop: true };
  const SLIDES = [
    {
      title: "$7,000,000.00",
      type: "Settlement",
      content: "Commercial Truck Wreck",
      subtitle: "Cervical Fusion Surgery",
      numbers: [
        "Attorney Fee: $2,800,000.00",
        "Expenses: $26,830.92",
        "Medical Expenses: $541,870.91",
        "Net Payment To Client: $3,519,283.24",
      ],
      synopsis:
        "Company vehicle ran a stop sign and t-boned our client crushing his car.",
    },
    {
      title: "$3,000,000.00",
      type: "Settlement",
      content: "18 Wheeler Wreck",
      subtitle: "Traumatic Brain Injury",
      numbers: [
        "Attorney Fee: $1,096,687.99",
        "Expenses: $49,500.09",
        "Medical Expenses: $25,995.40",
        "Net Payment To Client: $1,827,816.52",
      ],
      synopsis:
        "Fatigued and tired an 18 wheeler smashed into the back of our clients vehicle with her very young daughter in the back seat suffering a traumatic brain injury.",
    },
    {
      title: "$1,600,000.00",
      type: "Settlement",
      content: "Commercial Truck Wreck",
      subtitle: "Lumbar Microdiscectomy Surgery",
      numbers: [
        "Attorney Fee: $640,000.00",
        "Expenses: $34,574.01",
        "Medical Expenses: $165,040.87",
        "Net Payment To Client: $813,196.50",
      ],
      synopsis:
        "Box truck failed to slow down in rainy weather and slammed into the back of our client's vehicle.",
    },
    {
      title: "$1,000,000.00",
      type: "Settlement",
      content: "Oil Field Explosion",
      subtitle: "2nd Degree Facial Burns",
      numbers: [
        "Attorney Fee: $400,000.00",
        "Expenses: $42,577.82",
        "Medical Expenses: $16,090.50",
        "Net Payment To Client: $541,331.68",
      ],
      synopsis:
        "Oil well caught fire exploding into our clients face. He suffered bad burns on his entire face.",
    },
    {
      title: "$994,955.18",
      type: "Settlement",
      content: "Commercial Truck Wreck",
      subtitle: "Lumbar Fusion L4-L5 - L5-S1",
      numbers: [
        "Attorney Fee: $397,982.07",
        "Expenses: $39,256.35",
        "Medical Expenses: $231,757.00",
        "Net Payment To Client: $325,959.76",
      ],
      synopsis: "Company vehicle rear-ended our client in the merge lane.",
    },
    {
      title: "$985,224.91",
      type: "Settlement",
      content: "Commercial Truck Wreck",
      subtitle: "Child Death",
      numbers: [
        "Attorney Fee: $394,089.96",
        "Expenses: $3,184.55",
        "Medical Expenses: $47,956.47",
        "Net Payment To Client: $539,993.93",
      ],
      synopsis:
        "Company vehicle slammed into the back of a school bus causing it to flip over. Our client died in the wreck.",
    },
    {
      title: "$946,926.30",
      type: "Settlement",
      content: "Commercial Truck Wreck",
      subtitle: "Lumbar Laminectomy",
      numbers: [
        "Attorney Fee: $378,770.52",
        "Expenses: $6,833.54",
        "Medical Expenses: $138,248.00",
        "Net Payment To Client: $423,074.24",
      ],
      synopsis: "Company vehicle side-swiped our client.",
    },
    {
      title: "$850,000.00",
      type: "Settlement",
      content: "18 Wheeler Wreck",
      subtitle: "Lumbar Interbody Fusion",
      numbers: [
        "Attorney Fee: $340,000.00",
        "Expenses: $9,154.85",
        "Medical Expenses: $161,621.45",
        "Net Payment To Client: $339,023.73",
      ],
      synopsis: "18 Wheeler side swiped our client.",
    },
    {
      title: "$847,410.82",
      type: "Settlement",
      content: "Commercial Truck Wreck",
      subtitle: "Cervical Fusion Surgery",
      numbers: [
        "Attorney Fee: $338,964.32",
        "Expenses: $26,481.23",
        "Medical Expenses: $131,013.69",
        "Net Payment To Client: $350,951.57",
      ],
      synopsis:
        "Company vehicle ran the red light crossing over lanes and ran into our client's vehicle in a head-on collision.",
    },
  ];

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.muted = true;
      video
        .play()
        .then(() => {
          video.muted = !soundOn;
        })
        .catch((error) => {
          console.error("Error playing video:", error);
        });
    }
  }, [soundOn]);

  const handleFullscreen = () => {
    const video = videoRef.current;

    if (video) {
      if (!document.fullscreenElement) {
        if (video.webkitEnterFullscreen) {
          // Para iOS
          video.webkitEnterFullscreen();
        } else {
          // Para outros navegadores
          video.requestFullscreen();
        }
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className="w-full h-[92vh] flex flex-col items-center relative overflow-hidden mt-[84px]">
      <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover object-top [filter:brightness(1.1)_contrast(1.1)_saturate(1.2)_sepia(0.2)] z-10"
        src="https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/0103.mp4"
        poster="https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/morrell-poster-1.webp"
        playsInline
        autoPlay
        controls
        loop
        muted={!soundOn}
      />

      <div className="hidden lg:flex flex-col gap-2 absolute bottom-[500px] xs:bottom-[200px] sm:bottom-[110px] right-8 translate-x-1/2 sm:right-8 sm:translate-x-0 z-20">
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

      <div className="absolute top-0 left-0 w-full h-full bg-orange-900/10 mix-blend-overlay pointer-events-none z-20" />

      <div className="w-full bottom-0 left-0 grid grid-cols-1 xl:grid-cols-2 gap-2 xl:gap-1 absolute items-center pointer-events-none z-30">
        <div className="lg:hidden relative bottom-2 right-4 z-20 ml-auto flex flex-col gap-2">
          <button onClick={() => setSoundOn((prev) => !prev)}>
            {soundOn ? (
              <IoVolumeHighOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
            ) : (
              <IoVolumeMuteOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
            )}
          </button>
        </div>
        <div className="pointer-events-auto">
          <SliderDefault slides={SLIDES} options={OPTIONS} />
        </div>

        <div className="w-full h-fit flex flex-wrap sm:flex-nowrap gap-6 xl:pr-4 mb-[120px] xl:mb-5 items-center justify-center pointer-events-auto">
          <Image
            className="w-[100px] lg:w-[120px] xl:w-[140px] object-contain"
            src={super_lawyer}
            alt="news logo"
          />
          <Image
            className="w-[70px] lg:w-[60px] xl:w-[95px] object-contain"
            src={Forbes}
            alt="news logo"
          />
          <Image
            className="w-[100px] lg:w-[100px] xl:w-[190px] object-contain"
            src={Wsj}
            alt="news logo"
          />
          <Image
            className="w-[100px] lg:w-[120px] xl:w-[180px] object-contain"
            src={nbc_news}
            alt="news logo"
          />
          <Image
            className="w-[100px] lg:w-[120px] xl:w-[180px] object-contain"
            src={verdictsearch}
            alt="news logo"
          />
        </div>
      </div>

      <div className="w-full h-[200px] bg-gradient-to-t from-[rgba(0,0,0,0.67)] to-[rgba(0,0,0,0)] bottom-0 left-0 flex justify-between items-center absolute pointer-events-none z-20"></div>
    </div>
  );
}
