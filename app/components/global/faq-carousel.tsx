"use client";

import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import Image, { StaticImageData } from "next/image";
import React, { useRef, useState, useEffect } from "react";
import {
  IoVolumeMuteOutline,
  IoVolumeHighOutline,
  IoExpand,
} from "react-icons/io5";
import {
  NextButton,
  PrevButton,
  usePrevNextButtons,
} from "./CarouselArrowButtons";
import { DotButton, useDotButton } from "./CarouselDotButton";

import styles from "@/styles/faqCarousel.module.css";

const numberWithinRange = (number: number, min: number, max: number) =>
  Math.min(Math.max(number, min), max);

type SlideType = {
  title: string;
  image?: StaticImageData;
  video: string;
};

type PropType = {
  slides: SlideType[];
  options?: EmblaOptionsType;
  buttonText?: string;
};

const FaqCarousel: React.FC<PropType> = ({
  slides,
  options,
  buttonText = "SEE MORE FAQS",
}) => {
  const [showVideo, setShowVideo] = useState(false);
  const [soundOn, setSoundOn] = React.useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  if (videoRefs.current.length !== slides.length) {
    videoRefs.current = Array(slides.length).fill(null);
  }

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on("select", () => {
        const currentIndex = emblaApi.selectedScrollSnap();

        videoRefs.current.forEach((video, index) => {
          if (video) {
            if (index === currentIndex) {
              video.currentTime = 0;
              video.play();
            } else {
              video.pause();
            }
          }
        });
      });
    }
  }, [emblaApi]);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick: originalOnNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  const handleNextButtonClick = () => {
    setShowVideo(false);
    originalOnNextButtonClick();
  };

  const handleFullscreen = () => {
    const currentIndex = emblaApi?.selectedScrollSnap() ?? 0;
    const currentVideo = videoRefs.current[currentIndex];

    if (currentVideo) {
      if (!document.fullscreenElement) {
        currentVideo.requestFullscreen();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className={styles.embla}>
      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.container}>
          {slides.map((slide, index) => (
            <div className={styles.slide} key={index}>
              <div className="w-full h-screen flex flex-col items-center relative">
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  className="w-full h-full object-cover absolute top-0 left-0 object-top"
                  poster="https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/cover-video-2.webp"
                  src={slide.video}
                  playsInline
                  autoPlay
                  loop
                  muted={!soundOn}
                  controls
                />

                <div className="absolute bottom-[230px] xxs:bottom-[200px] md:bottom-[130px] right-6 z-20 flex flex-col items-end gap-2">
                  <button
                    className="hidden lg:block pointer-events-auto"
                    onClick={handleFullscreen}
                  >
                    <IoExpand className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
                  </button>
                  <button onClick={() => setSoundOn((prev) => !prev)}>
                    {soundOn ? (
                      <IoVolumeHighOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
                    ) : (
                      <IoVolumeMuteOutline className="w-10 h-10 bg-[#0B1838] border border-white rounded-full p-2" />
                    )}
                  </button>
                  <NextButton
                    onClick={handleNextButtonClick}
                    disabled={nextBtnDisabled}
                    className="cursor-pointer bg-[#0B1838] py-2 pl-3 pr-2 border border-white text-sm lg:text-md flex justify-center items-center gap-2"
                  >
                    {buttonText}
                  </NextButton>
                </div>

                <div className="absolute bottom-16 lg:bottom-[65px] left-0 z-20 w-full flex flex-col items-center gap-8 px-5 pb-12 lg:pb-0">
                  <h2 className="text-3xl text-center md:text-4xl max-w-[100%] sm:max-w-[70%] xl:max-w-[100%]">
                    {slide.title}
                  </h2>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FaqCarousel;
