"use client";
import React, { useState } from "react";
import FaqCarousel from "./global/faq-carousel";
import { EmblaOptionsType } from "embla-carousel";

// Components
import Morrell from "@/public/images/morrell-faq.jpeg";

export default function FaqSection() {
  const OPTIONS: EmblaOptionsType = { loop: true };
  const SLIDES = [
    {
      title: "Is Hiring a Former District Attorney an Advantage?",
      image: Morrell,
      video:
        "https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/Is+Hiring+a+Former+District+Attorney+an+Advantage+FAQ.mp4",
    },
    {
      title: "Should I Handle My Claim By Myself?",
      image: Morrell,
      video:
        "https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/Should+I+Handle+My+Claim+By+Myself+FAQ.mp4",
    },
    {
      title: "Should I Hire an Attorney Quickly?",
      image: Morrell,
      video:
        "https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/Should+I+Hire+an+Attorney+Quickly+FAQ.mp4",
    },
  ];

  return (
    <div
      id="faq"
      className="w-full h-screen flex flex-col items-center relative"
    >
      <FaqCarousel
        buttonText="SEE MORE FAQS"
        slides={SLIDES}
        options={OPTIONS}
      />

      {/* <div className="w-full h-[300px] bg-gradient-to-t from-[rgb(16,16,16)] to-[rgba(16,16,16,0)] bottom-0 left-0 flex justify-between items-center z-10 absolute"></div> */}
    </div>
  );
}
