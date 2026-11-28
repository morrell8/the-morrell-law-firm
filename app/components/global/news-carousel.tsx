"use client";

import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Image, { StaticImageData } from "next/image";

// Styles
import styles from "@/styles/newsCarousel.module.css";

type SlideType = {
  image: StaticImageData;
};

type PropType = {
  imgs: SlideType[];
  options?: EmblaOptionsType;
};

const NewsCarousel: React.FC<PropType> = ({ imgs, options }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [
    AutoScroll({ playOnInit: true, speed: 0.6 }),
  ]);

  return (
    <section className={styles.carousel}>
      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.container}>
          {imgs.map((img, index) => (
            <div className={styles.slide} key={index}>
              <Image
                  className={styles.newsLogo}
                  src={img.image}
                  alt="news logo"
                />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsCarousel;
