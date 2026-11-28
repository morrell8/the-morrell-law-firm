"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

import AwardThree from "@/public/images/award-3.png";
import SuperLawyers from "@/public/images/super-lawyers.png";
import OnePercent from "@/public/images/one-percent.png";
import Prosecuting from "@/public/images/prosecuting.png";
import MultiMillionDollar from "@/public/images/multi-million.png";
import Under40 from "@/public/images/under-40.png";
import TexasBarFellow from "@/public/images/texas-bar-fellow.webp";
import Trucking from "@/public/images/trucking-top-10.png";
import TheStateBarOfTexas from "@/public/images/state-bar-of-texas.png";
import FormerFelony from "@/public/images/former-felony.png";
import HoustonsTopLawyers from "@/public/images/houstons-top-lawyers.png";
import Top50Verdicts from "@/public/images/top-50-verdicts.png";
import Top100Verdicts from "@/public/images/top-100-verdicts.png";
import Top100 from "@/public/images/award-3.png";

const awards = [
  {
    src: TheStateBarOfTexas,
    alt: "Specialize in 18 Wheeler & Commercial Truck Wrecks",
    title: "Specialize in 18 Wheeler & Commercial Truck Wrecks",
    description:
      "I have worked on cases ranging from Commercial Truck Death Cases, to Scientology Torture Cases, to International Class Action Lawsuits. We now exclusively specialize in 18 Wheeler & Commercial Truck wrecks and strive to be one of the best law firms in the country.",
  },
  {
    src: MultiMillionDollar,
    alt: "Multi-Million Dollar Advocates Forum (Less than 1%)",
    title: "Multi-Million Dollar Advocates Forum (Less than 1%)",
    description:
      "The Million Dollar Advocates Forum is one of the most prestigious groups of trial lawyers in the United States. Membership is limited to attorneys who have won million or multi-million dollar verdicts and settlements. Fewer than 1% of U.S. lawyers are members.",
  },
  {
    src: OnePercent,
    alt: "Nation's Top One Percent (Less than 1%)",
    title: "Nation's Top One Percent (Less than 1%)",
    description:
      "The selection process and research done by The National Association of Distinguished Counsel is second to none to determine which lawyers can join the elite few. Specifically, less than 1% of practicing attorneys in the United States are members.",
  },
  {
    src: SuperLawyers,
    alt: "Super Lawyer (Only 2.5% Selected in TX)",
    title: "Super Lawyer (Only 2.5% Selected in TX)",
    description:
      "Super Lawyers Magazine is a publication that includes the annual Super Lawyers List. This list distinguishes attorneys who have attained a high-degree of peer recognition and professional achievement. Less than 2.5% of lawyers are selected in Texas.",
  },
  {
    src: Trucking,
    alt: "Top 10 Trucking Lawyer (National Trial Lawyers)",
    title: "Top 10 Trucking Lawyer (National Trial Lawyers)",
    description:
      "The National Trial Lawyers Top 10 is an invitation-only organization composed of the premier trucking lawyers in America. Selection is based on a thorough multi-phase objective and uniform process which includes peer nominations and 3rd party research.",
  },
  {
    src: Top100,
    alt: "Top 100 Trial Lawyers (National Trial Lawyers)",
    title: "Top 100 Trial Lawyers (National Trial Lawyers)",
    description:
      "The National Trial Lawyers Top 100 is an invitation-only organization composed of the premier trial lawyers in America. Selection is based on a thorough multi-phase objective and uniform process which includes peer nominations and 3rd party research.",
  },
  {
    src: Top100Verdicts,
    alt: "Top 100 Verdicts in Texas (Top Verdicts)",
    title: "Top 100 Verdicts in Texas (Top Verdicts)",
    description:
      "Top Verdicts is an online journal dedicated to compiling and publishing annual lists of the largest financial recoveries obtained by lawyers in America. We have been chosen for this list multiple times.",
  },
  {
    src: Top50Verdicts,
    alt: "Top 50 Verdicts in Personal Injury (Top Verdicts)",
    title: "Top 50 Verdicts in Personal Injury (Top Verdicts)",
    description:
      "Top Verdicts is an online journal dedicated to compiling and publishing annual lists of the largest financial recoveries obtained by lawyers in America. We have been chosen for this list multiple times.",
  },
  {
    src: HoustonsTopLawyers,
    alt: "Houston's Top Lawyers (Houstonia Magazine)",
    title: "Houston's Top Lawyers (Houstonia Magazine)",
    description:
      "Houstonia Magazine announces their selection of top Lawyers in Houston, Texas. This list highlights some of the very best attorneys Houston has to offer. Attorneys are nominated and selected by their peers in a voting process conducted every year.",
  },
  // {
  //   src: Under40,
  //   alt: "Top 40 Under 40 Trial Lawyers",
  //   title: "Top 40 Under 40",
  //   description:
  //     "Named to the Top 40 Under 40 Trial Lawyers list, honoring exceptional young attorneys who have demonstrated excellence in trial advocacy and client representation.",
  // },
  // {
  //   src: Prosecuting,
  //   alt: "Texas District & County Attorneys Association",
  //   title: "Texas District & County Attorneys",
  //   description:
  //     "Member of the Texas District & County Attorneys Association, demonstrating commitment to prosecutorial excellence and the pursuit of justice in Texas courts.",
  // },
  // {
  //   src: TexasBarFellow,
  //   alt: "Texas Bar Foundation Fellow",
  //   title: "Texas Bar Foundation Fellow",
  //   description:
  //     "Elected as a Fellow of the Texas Bar Foundation, the premier philanthropic organization for the legal profession, recognizing outstanding contributions to the legal community.",
  // },
];

export default function AwardsBadges() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === awards.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? awards.length - 1 : prevIndex - 1
    );
  };

  const currentAward = awards[currentIndex];

  // Show different number of badges based on screen width
  // 5 badges for screens < 1536, 8 badges for larger screens
  const visibleBadges = 8; // This will be controlled by CSS classes
  const visibleBadgesSmall = 3;

  // For larger screens (>= 1536)
  const startIndexLarge = Math.max(
    0,
    Math.min(
      currentIndex - Math.floor(visibleBadges / 2),
      awards.length - visibleBadges
    )
  );
  const endIndexLarge = Math.min(
    startIndexLarge + visibleBadges,
    awards.length
  );

  // For smaller screens (< 1536)
  const startIndexSmall = Math.max(
    0,
    Math.min(
      currentIndex - Math.floor(visibleBadgesSmall / 2),
      awards.length - visibleBadgesSmall
    )
  );
  const endIndexSmall = Math.min(
    startIndexSmall + visibleBadgesSmall,
    awards.length
  );

  return (
    <div className="bg-[#061333] text-white border-b border-white py-5">
      {/* Desktop Version */}
      <div className="hidden lg:flex flex-row items-center justify-center gap-4 relative px-4">
        {/* Left button */}
        <motion.button
          onClick={prevSlide}
          className="absolute left-4 z-10"
          aria-label="Slide anterior"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <IoChevronBack className="w-12 h-12 text-white" />
        </motion.button>

        {/* Main content with logo and description */}
        <div className="w-full flex flex-row items-center justify-center max-w-[600px] gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentAward.alt}
              initial={{ opacity: 0, x: -20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-[260px] min-w-[80px] h-auto"
            >
              <Image src={currentAward.src} alt={currentAward.alt} className="min-h-[70px] w-fit" />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentAward.title}-${currentAward.description}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }}
              className="flex flex-col items-start justify-center"
            >
              <h2 className="text-2xl font-friz leading-tight whitespace-nowrap">
                {currentAward.title}
              </h2>
              <p className="text-xs text-white/80">
                {currentAward.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-[1px] h-[100px] bg-white mx-6" />

        {/* Additional logos in horizontal line - responsive count */}
        <div className="w-fit flex flex-row gap-4 items-center">
          {/* Show 3 logos for screens < 1536 */}
          <div className="flex flex-row gap-4 items-center 2xl:hidden">
            {awards
              .slice(startIndexSmall, endIndexSmall)
              .map((award, index) => {
                const actualIndex = startIndexSmall + index;
                return (
                  <motion.div
                    key={actualIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-[80px] h-[80px] flex items-center justify-center cursor-pointer transition-opacity duration-200 ${
                      actualIndex === currentIndex
                        ? "opacity-50"
                        : "opacity-100 hover:opacity-80"
                    }`}
                    onClick={() => setCurrentIndex(actualIndex)}
                  >
                    <Image
                      src={award.src}
                      alt={award.alt}
                      className="w-full h-auto object-contain"
                    />
                  </motion.div>
                );
              })}
          </div>

          {/* Show 8 logos for screens >= 1536 */}
          <div className="hidden 2xl:flex flex-row gap-8 items-center">
            {awards
              .slice(startIndexLarge, endIndexLarge)
              .map((award, index) => {
                const actualIndex = startIndexLarge + index;
                return (
                  <motion.div
                    key={actualIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-[80px] h-[80px] flex items-center justify-center cursor-pointer transition-opacity duration-200 ${
                      actualIndex === currentIndex
                        ? "opacity-50"
                        : "opacity-100 hover:opacity-80"
                    }`}
                    onClick={() => setCurrentIndex(actualIndex)}
                  >
                    <Image
                      src={award.src}
                      alt={award.alt}
                      className="w-full h-auto object-contain"
                    />
                  </motion.div>
                );
              })}
          </div>
        </div>

        {/* Right button */}
        <motion.button
          onClick={nextSlide}
          className="absolute right-4 z-10"
          aria-label="Próximo slide"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <IoChevronForward className="w-12 h-12 text-white" />
        </motion.button>
      </div>

      {/* Mobile Version */}
      <div className="lg:hidden flex flex-col items-center px-4">
        {/* Main content */}
        <div className="flex flex-row gap-4 items-center lg:items-start mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentAward.alt}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-[40%] max-w-[100px] h-auto flex items-center justify-center"
            >
              <Image src={currentAward.src} alt={currentAward.alt} className="min-h-[60px] w-fit" />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentAward.title}-${currentAward.description}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }}
              className="text-start w-full lg:w-[60%]"
            >
              <h2 className="text-base leading-tight font-friz mb-1">
                {currentAward.title}
              </h2>
              <p className="text-[12px] text-white/80 leading-tight">
                {currentAward.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-full h-[1px] bg-white mb-6" />

        {/* Logos grid for mobile */}
        <div className="grid grid-cols-3 gap-y-3 gap-x-6 w-full items-center justify-center">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`w-full aspect-square flex items-center justify-center cursor-pointer transition-opacity duration-200 ${
                index === currentIndex
                  ? "opacity-50"
                  : "opacity-100 hover:opacity-80"
              }`}
              onClick={() => setCurrentIndex(index)}
            >
              <Image
                src={award.src}
                alt={award.alt}
                className="w-full h-auto object-contain"
              />
            </motion.div>
          ))}
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center gap-6 mb-2 mt-4">
          {/* <motion.button
            onClick={prevSlide}
            className="p-2 rounded-full transition-colors duration-200"
            aria-label="Slide anterior"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <IoChevronBack className="w-5 h-5 text-white" />
          </motion.button> */}

          {/* Slide indicators */}
          <div className="flex gap-2">
            {awards.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                  index === currentIndex ? "bg-white" : "bg-white/30"
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>

          {/* <motion.button
            onClick={nextSlide}
            className="p-2 rounded-full transition-colors duration-200"
            aria-label="Próximo slide"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <IoChevronForward className="w-5 h-5 text-white" />
          </motion.button> */}
        </div>
      </div>
    </div>
  );
}
