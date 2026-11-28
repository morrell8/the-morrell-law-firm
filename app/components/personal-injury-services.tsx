"use client";
import React, { useState } from "react";

export default function PersonalInjuryServices() {
  const [selectedDiv, setSelectedDiv] = useState("");

  // Dados dinâmicos
  const sections = [
    {
      id: "lawyers",
      title: "TRIAL LAWYERS",
      bgClass: "bg-trial_lawyers",
      content: (
        <>
          Our Trial Lawyers have a proven track record of winning. We have tried
          over 50 jury trials to verdict.
          <br className="hidden md:block"/>
          {" "}This is in the top 1% of all lawyers. I give you my word we will be
          relentless in protecting you and your family.
        </>
      ),
    },
    {
      id: "client",
      title: "CLIENT SERVICE",
      bgClass: "bg-client_mobile md:bg-client",
      content:
        "We prioritize clear communication and personalized attention for every client. Our team is available 24/7 to address your concerns and keep you informed throughout your case. We handle all aspects of your claim so you can focus on recovery.",
    },
    {
      id: "doctors",
      title: "THE DOCTORS",
      bgClass: "bg-doctors_mobile md:bg-doctors",
      content: (
        <>
          If necessary and you need guidance, we work with a network of trusted
          medical professionals.
          <br className="hidden md:block"/>
          {" "}These medical providers will do everything to ensure you receive the
          proper care needed for your recovery.
        </>
      ),
    },
  ];

  return (
    <div
      className={`relative w-full h-[700px] sm:h-screen flex flex-col items-center justify-end transition-all duration-500 ease-in-out ${
        sections.find((section) => section.id === selectedDiv)?.bgClass ||
        "bg-doctors_mobile md:bg-doctors"
      } bg-no-repeat bg-cover relative bg-top`}
    >
      <div className="w-full px-5 sm:px-0 sm:w-5/6 z-20">
        <div className="flex flex-col items-center gap-4 md:gap-8 pb-11 md:pb-20">
          <h2
            className={`text-3xl pb-1 md:text-5xl ${
              selectedDiv ? "hidden" : "block"
            }`}
          >
            Personal Injury Services
          </h2>

          <div className="max-w-[900px] flex flex-col gap-4 text-center text-lg">
            <p
              className={`transition-all duration-500 ease-in-out ${
                selectedDiv
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-4 pointer-events-none"
              }`}
            >
              {sections.find((section) => section.id === selectedDiv)?.content}
            </p>
          </div>

          <div className="w-full flex justify-between gap-2 xs:gap-3 md:gap-8 z-20 max-w-[1100px]">
            {sections.map((section) => (
              <div
                key={section.id}
                className={`flex flex-col items-center font-friz-quadrata cursor-pointer text-center 
                text-[11px] xs:text-[14px] md:text-[16px] 
                tracking-[1px] xs:tracking-[2px]
                px-2 xs:px-5 md:px-11 
                py-2 xs:py-3 md:py-4 
                bg-[#061333] border border-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] 
                transition-all duration-300 ${
                  selectedDiv === section.id
                    ? "text-[#071a44] bg-[#ffffff]"
                    : ""
                }`}
                onClick={() => setSelectedDiv(section.id)}
              >
                <h3 className="text-sm sm:text-lg md:text-2xl text-center">
                  {section.title}
                </h3>
                <p className="text-[10px] sm:text-sm text-center text-nowrap">
                  Learn More
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* <div className="w-full h-[300px] bg-gradient-to-t from-[rgb(16,16,16)] to-[rgba(16,16,16,0)] bottom-0 left-0 flex justify-between items-center z-10 absolute"></div> */}
    </div>
  );
}
