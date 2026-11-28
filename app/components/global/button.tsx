import Image from "next/image";

import MorrellLogo from "@/public/images/morrell-logo-lightmode.svg";

import styles from "@/styles/testimonials.module.css";

export default function button() {
  return (
    <div className="grid place-content-center">
      <div
        className="group relative inline-flex items-center"
        // x-data="{ hover: false }"
        // x-n:mouseenter="hover = true"
        // x-on:mouseleave="hover = false"
      >
        <svg
          width="0"
          height="0"
          className="absolute hidden"
          color-interpolation-filters="sRGB"
        >
          <defs>
            <filter id="buttonFilter">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="5"
                result="blur"
              ></feGaussianBlur>
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
                result="buttonFilter"
              ></feColorMatrix>
              <feComposite
                in="SourceGraphic"
                in2="buttonFilter"
                operator="atop"
              ></feComposite>
              <feBlend in="SourceGraphic" in2="buttonFilter"></feBlend>
            </filter>
          </defs>
        </svg>

        <a
          href="#"
          className="| group relative inline-flex outline-none focus:outline-none"
          style={{ filter: "url(#buttonFilter)" }}
        >
          <div className="border-default bg-gradient-to-r from-[#8f8f8f] to-[#bbbbbb] relative inline-flex w-auto items-center justify-center overflow-hidden rounded-full px-5 py-2.5 leading-tight text-gray-600 shadow-none">
            <div className="relative inline-flex flex-shrink-0 text-white text-sm tracking-widest">
              <div>PLAY VIDEO</div>
            </div>
          </div>
          <div
            className={`bg-[#bbb] | | | js-button-icon -ml-1 flex h-12 w-12 flex-shrink-0 transform items-center justify-center overflow-hidden rounded-full transition-transform ${styles.animate}`}
          ></div>
        </a>

        <div
          className={`| || js-button-arrow absolute right-1.5 top-1.5 z-20 flex h-9 w-9 transform items-center justify-center transition-transform ${styles.animate}`}
        >
          <div className="relative overflow-hidden text-gray-600">
            <div className="|| js-button-arrow-icon-primary relative left-0 top-0 transform transition-transform duration-300">
              <Image className="h-6 w-6" src={MorrellLogo} alt="Morrell Logo" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
