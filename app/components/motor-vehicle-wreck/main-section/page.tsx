"use client";

import React from "react";
import Image from "next/image";
import { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import super_lawyer from "@/public/images/super-lawyers-logo.png";
import nbc_news from "@/public/images/nbc-news.png";
import verdictsearch from "@/public/images/verdictsearch.png";
import Forbes from "@/public/images/forbes.svg";
import Wsj from "@/public/images/wsj.svg";
import { Fragment } from "react";
import signature from "@/public/images/signature.svg";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const caseResults = [
  {
    amount: "$7,000,000",
    title: "Commercial Truck Wreck - Settlement",
    subtitle: "Cervical Fusion Surgery",
    attorneyFees: "$2,800,000.00",
    expenses: "$26,830.92",
    medicalExpenses: "$541,870.91",
    netToClient: "$3,519,283.24",
  },
  {
    amount: "$3,000,000",
    title: "18 Wheeler Accident - Settlement",
    subtitle: "Traumatic Brain Injury",
    attorneyFees: "$1,096,687.99",
    expenses: "$49,500.09",
    medicalExpenses: "$25,995.40",
    netToClient: "$1,827,816.52",
  },
  {
    amount: "$1,600,000",
    title: "Commercial Truck Wreck - Settlement",
    subtitle: "Lumbar Miscrodiscectomy Surgery",
    attorneyFees: "$675,207.58",
    expenses: "$34,574.01",
    medicalExpenses: "$165,040.87",
    netToClient: "$813,196.50",
  },
  {
    amount: "$1,000,000",
    title: "Oil Field Explosion - Settlement",
    subtitle: "2nd Degree Facial Burns",
    attorneyFees: "$400,000.00",
    expenses: "$42,577.82",
    medicalExpenses: "$16,090.50",
    netToClient: "541,331.68",
  },
  {
    amount: "$994,955.18",
    title: "Commercial Vehicle Wreck - Settlement",
    subtitle: "Lumbar Fusion L4-L5 - L5-S1",
    attorneyFees: "$397,982.07",
    expenses: "$39,256.35",
    medicalExpenses: "$231,757.00",
    netToClient: "$325,959.76",
  },
  {
    amount: "$985,224.91",
    title: "Commercial Truck Wreck - Settlement",
    subtitle: "Child Death",
    attorneyFees: "$394,089.96",
    expenses: "$3,184.55",
    medicalExpenses: "$47,956.47",
    netToClient: "$539,993.93",
  },
  {
    amount: "$946,926.30",
    title: "Commercial Truck Wreck - Settlement",
    subtitle: "Lumbar Laminectomy",
    attorneyFees: "$378,770.52",
    expenses: "$6,833.54",
    medicalExpenses: "$138,248.00",
    netToClient: "$423,074.24",
  },
  {
    amount: "$850,000.00",
    title: "18 Wheeler Wreck - Settlement",
    subtitle: "Lumbar Interbody Fusion",
    attorneyFees: "$340,000.00",
    expenses: "$9,154.85",
    medicalExpenses: "$161,621.45",
    netToClient: "$339,023.73",
  },
  {
    amount: "$847,410.82",
    title: "Commercial Truck Wreck - Settlement",
    subtitle: "Cervical Fusion Surgery",
    attorneyFees: "$338,964.32",
    expenses: "$26,481.23",
    medicalExpenses: "$131,013.69",
    netToClient: "$350,951.57",
  },
];

export default function MainSection() {
  const [swiper, setSwiper] = React.useState<SwiperType | null>(null);

  return (
    <Fragment>
      <div
        id="truck-wrecks"
        className="w-full h-[76vh] lg:h-[91vh] flex flex-col items-start justify-end pt-24 relative overflow-hidden mt-[84px]"
      >
        <img
          className="absolute top-0 left-0 w-full h-full object-cover object-top"
          src="https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/morrell-bg.png"
          alt="Truck Accident"
        />

        <div className="bottom-[190px] md:top-[60px] md:bottom-auto left-1/2 transform -translate-x-1/2 md:left-[0px] xl:left-[120px] md:transform-none absolute items-center justify-center z-30">
          <div className="flex flex-col items-center justify-center w-full max-w-2xl xl:max-w-4xl">
            <div className="w-full relative">
              <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={0}
                slidesPerView={1}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={false}
                loop={true}
                className="w-full max-w-2xl"
                onSwiper={(swiperInstance) => setSwiper(swiperInstance)}
              >
                {caseResults.map((caseResult, index) => (
                  <SwiperSlide key={index}>
                    <div className="flex flex-col items-center justify-center text-center px-4">
                      <h2 className="text-[60px] md:text-[100px] font-times italic font-semibold text-white">
                        {caseResult.amount}
                      </h2>
                      <p className="pointer-events-auto font-times italic font-semibold text-lg md:text-3xl text-center w-full max-w-2xl -mt-2 text-white">
                        {caseResult.title} <br />
                        {caseResult.subtitle}
                      </p>
                      <div className="flex flex-col gap-1 w-full max-w-xl mx-auto mt-4 md:mt-8 italic font-times font-semibold leading-[1] items-center text-sm md:text-lg text-white">
                        <p>Attorney Fees: {caseResult.attorneyFees}</p>
                        <p>Expenses: {caseResult.expenses}</p>
                        <p>Medical Expenses: {caseResult.medicalExpenses}</p>
                        <p>Net to Client: {caseResult.netToClient}</p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              {/* <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: caseResults.length }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => swiper?.slideTo(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      swiper?.realIndex === index
                        ? "bg-white"
                        : "bg-white/40 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div> */}
            </div>
          </div>
        </div>

        <a
          href="tel:+18336677355"
          className="2xl:hidden absolute bottom-[110px] lg:bottom-[180px] sm:bottom-32 left-1/2 transform -translate-x-1/2 sm:left-4 sm:transform-none mt-4 w-fit cursor-pointer bg-[#0B1838] py-2 px-3 border border-white text-sm lg:text-md flex flex-col justify-center items-center lg:mr-6 gap-0 leading-tight"
        >
          <h4 className="uppercase font-times tracking-wider whitespace-nowrap text-center">
            Call (833) 667-7355
          </h4>
          <h4 className="uppercase font-times tracking-wider whitespace-nowrap text-center">
            For A Free Consultation
          </h4>
        </a>

        <div className="hidden 2xl:flex absolute bottom-[400px] right-[130px] 3xl:right-[200px] flex-col items-center justify-center gap-10">
          <Image src={signature} alt="signature" className="w-[450px] h-fit" />

          <a
            href="tel:+18336677355"
            className="sm:transform-none mt-4 w-fit cursor-pointer bg-[#0B1838] py-2 px-3 border border-white text-sm lg:text-md flex flex-col justify-center items-center lg:mr-6 gap-0 leading-tight"
          >
            <h4 className="uppercase font-times tracking-wider whitespace-nowrap text-center">
              Call (833) 667-7355
            </h4>
            <h4 className="uppercase font-times tracking-wider whitespace-nowrap text-center">
              For A Free Consultation
            </h4>
          </a>
        </div>

        <div className="w-full bottom-0 left-0 grid grid-cols-1 xl:grid-cols-3 lg:gap-2 xl:gap-10 absolute items-center justify-center pointer-events-none z-30">
          <div className="w-full h-full flex flex-col items-start justify-center bg-[#061333] border-r border-white py-5 pl-6 pr-4 overflow-hidden">
            <h2 className="w-full text-center lg:text-start md:text-3xl text-[clamp(0.6rem,5vw,3rem)] lg:whitespace-normal whitespace-nowrap">
              Car & Commercial Truck Wreck Cases
            </h2>
            <p className="text-white text-sm md:text-lg font-times capitalize">
              Call me personally (50+ Jury Trials | Many $1,000,000 +
              Recoveries){" "}
            </p>
          </div>

          <div className="hidden lg:flex px-2 lg:px-0 mt-4 lg:mt-0 col-span-2 w-full h-fit flex-wrap sm:flex-nowrap gap-4 lg:gap-12 xl:pr-4 items-center justify-center pointer-events-auto">
            <Image
              className="w-[120px] lg:w-[160px] xl:w-[180px] object-contain"
              src={super_lawyer}
              alt="news logo"
            />
            <Image
              className="w-[80px] lg:w-[120px] xl:w-[140px] object-contain"
              src={Forbes}
              alt="news logo"
            />
            <Image
              className="w-[120px] lg:w-[160px] xl:w-[200px] object-contain"
              src={Wsj}
              alt="news logo"
            />
            <Image
              className="w-[120px] lg:w-[160px] xl:w-[200px] object-contain col-start-1"
              src={nbc_news}
              alt="news logo"
            />
            <Image
              className="w-[120px] lg:w-[160px] xl:w-[200px] object-contain col-start-2"
              src={verdictsearch}
              alt="news logo"
            />
          </div>
        </div>
      </div>

      <div className="lg:hidden w-full pointer-events-none z-30">
        <div className="px-2 mt-4 col-span-2 w-full h-fit grid grid-cols-3 gap-4 items-center justify-items-center pointer-events-auto">
          <Image
            className="w-[120px] lg:w-[160px] xl:w-[180px] object-contain"
            src={super_lawyer}
            alt="news logo"
          />
          <Image
            className="w-[80px] lg:w-[120px] xl:w-[140px] object-contain"
            src={Forbes}
            alt="news logo"
          />
          <Image
            className="w-[120px] lg:w-[160px] xl:w-[200px] object-contain"
            src={Wsj}
            alt="news logo"
          />
          <div className="col-span-3 flex justify-center gap-4">
            <Image
              className="w-[120px] lg:w-[160px] xl:w-[200px] object-contain"
              src={nbc_news}
              alt="news logo"
            />
            <Image
              className="w-[120px] lg:w-[160px] xl:w-[200px] object-contain"
              src={verdictsearch}
              alt="news logo"
            />
          </div>
        </div>
      </div>
    </Fragment>
  );
}
