"use client";

import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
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
  video: string;
  description: string;
  subtitle: string;
};

type PropType = {
  slides: SlideType[];
  options?: EmblaOptionsType;
  buttonText?: string;
};

const ClientStoriesCarousel: React.FC<PropType> = ({
  slides,
  options,
  buttonText = "SEE MORE FAQS",
}) => {
  const [showVideo, setShowVideo] = useState(false);
  const [soundOn, setSoundOn] = React.useState(false);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (videoRefs.current.length !== slides.length) {
    videoRefs.current = Array(slides.length).fill(null);
  }

  const [emblaRef, emblaApi] = useEmblaCarousel(options);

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

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick: originalOnNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  const handleNextButtonClick = () => {
    setShowVideo(false);
    originalOnNextButtonClick();

    setTimeout(() => {
      const currentIndex = emblaApi?.selectedScrollSnap() ?? 0;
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
    }, 50);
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
            <div
              className={`${styles.slide} relative w-full h-screen`}
              key={index}
            >
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                className="w-full h-full object-cover absolute top-0 left-0 object-top"
                src={slide.video}
                playsInline
                autoPlay
                loop
                controls
                muted={!soundOn}
              />

              <div className="w-full absolute bottom-40 lg:bottom-24 left-0 flex flex-col lg:flex-row justify-between items-end z-20 gap-4 pointer-events-none">
                <div className="hidden lg:flex flex-col gap-2 absolute bottom-[64px] lg:bottom-[140px] right-6 z-20">
                  <button
                    className="pointer-events-auto"
                    onClick={handleFullscreen}
                  >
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
                    <NextButton
                      onClick={handleNextButtonClick}
                      disabled={nextBtnDisabled}
                      className="cursor-pointer bg-[#0B1838] py-2 pl-3 pr-2 border border-white text-sm lg:text-md flex justify-center items-center gap-2"
                    >
                      {buttonText}
                    </NextButton>
                  </div>
                </div>
                <div className="flex max-w-[950px] w-full md:max-w-[950px] pointer-events-none">
                  <div className="flex flex-col md:flex-col w-full md:min-w-fit justify-center bg-[#061333] pl-4 md:pl-20 pr-4 md:pr-7 py-4 border-r-[3px] border-[#fff] pointer-events-none">
                    <div className="flex flex-row md:flex-col items-center md:items-start gap-2 md:gap-0 justify-center w-full">
                      <h2 className="text-base xs:text-lg sm:text-xl md:text-4xl md:text-nowrap mt-0 md:mt-2 text-center md:text-left times pointer-events-none">
                        {slide.title}
                      </h2>
                      <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl md:text-nowrap text-center md:text-left times pointer-events-none">
                        {slide.subtitle}
                      </h3>
                    </div>
                  </div>
                  <div className="times text-md md:text-lg text-[#E9E9E9] hidden md:flex backdrop-blur-sm bg-gradient-to-r from-[rgba(0,0,0,0.50)] to-[rgba(0,0,0,0)] pl-7 py-3 pr-7 items-center pointer-events-none">
                    <p className="pointer-events-none">{slide.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden lg:flex absolute lg:relative bottom-44 sm:bottom-32 lg:bottom-[10px] left-0 w-full justify-center">
          <div className={styles.buttonsContainer}>
            <div className={styles.buttons}>
              <NextButton
                onClick={handleNextButtonClick}
                disabled={nextBtnDisabled}
              >
                {buttonText}
              </NextButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientStoriesCarousel;
