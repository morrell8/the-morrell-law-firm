"use client";

import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

// Styles
import styles from "@/styles/defaultSlider.module.css";

type SlideType = {
  title: string;
  type: string;
  content: string;
  numbers: string[];
  synopsis: string;
  subtitle: string;
};

type PropType = {
  slides: SlideType[];
  options?: EmblaOptionsType;
};

const SliderDefault: React.FC<PropType> = ({ slides, options }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [
    Autoplay({ playOnInit: true, delay: 6000 }),
  ]);

  return (
    <section className={styles.carousel}>
      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.container}>
          {slides.map((slide, index) => (
            <div className={styles.slide} key={index}>
              <div className="flex flex-col justify-center sm:max-w-[350px] items-center bg-[#061333] pl-4 md:pl-20 pr-4 md:pr-7 py-2 sm:py-4 border-b-[3px] sm:border-b-0 sm:border-r-[3px] border-[#fff]">
                <h2 className="text-xl md:text-4xl text-nowrap mt-2">
                  {slide.title}
                </h2>
                <h3 className="text-lg md:text-lg text-nowrap text-center">
                  {slide.type}
                </h3>
                <div className="w-full flex flex-col">
                  <p className="font-semibold text-xs sm:text-sm text-center">
                    {slide.content}
                  </p>
                  <p className="font-semibold text-xs sm:text-sm text-center">
                    {slide.subtitle}
                  </p>
                </div>
              </div>
              <div className="hidden sm:flex flex-col gap-2 justify-center items-start times text-md md:text-lg text-[#E9E9E9] backdrop-blur-sm bg-gradient-to-r from-[rgba(0,0,0,0.50)] to-[rgba(0,0,0,0)] pl-7 py-1 pr-7">
                <div className="flex 2xl:flex-row flex-col items-start gap-2 sm:gap-3">
                  <p className="text-xs sm:text-sm text-nowrap flex flex-col">
                    <span className="underline font-semibold text-base">Settlement Breakdown:</span>
                    {slide.numbers.map((number, idx) => (
                      <span key={idx}>{number}</span>
                    ))}
                  </p>
                  <div className="flex flex-col text-xs sm:text-sm items-center">
                    {/* <p className="underline text-center">Summary:</p> */}
                    <h3 className="times text-left">{slide.synopsis}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SliderDefault;
