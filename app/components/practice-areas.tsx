"use client";
import React, { useState } from "react";
import Image from "next/image";
import WheelerWrecks from "@/public/images/18-wheeler-wrecks.jpg";
import UberLyft from "@/public/images/uber-lyft.jpg";
import dwi from "@/public/images/dwi.jpg";
import motorcycle from "@/public/images/motorcycle.jpg";
import catastrophic from "@/public/images/catastrophic.jpg";
import wrongful from "@/public/images/wrongful.jpg";
import { FaAngleRight } from "react-icons/fa6";
import WorkerPlace from "@/public/images/worker-place.jpg";
import BrainInjury from "@/public/images/brain-injury.jpg";
import WorkTruck from "@/public/images/worktruck.jpg";

import styles from "@/styles/practiceAreas.module.css";

const allAreas = [
  {
    title: "18 Wheeler Wrecks",
    description: (
      <>
        Specialize in 18 Wheeler Wreck Investigations & <br />Jury Trials for victims
        of devastating truck wrecks.
      </>
    ),
    image: WheelerWrecks,
    imageAlt: "People with archives",
  },
  {
    title: "Commercial Truck Wrecks",
    description: (
      <>
        We are world class when it comes to commercial truck wrecks <br />
        and making sure you are fully compensated for your injuries.
      </>
    ),
    image: WorkTruck,
    imageAlt: "Driving While Intoxicated",
  },
  {
    title: "Uber, Lyft, & Amazon Wrecks",
    description:
      "Expert handling of rideshare and delivery vehicle wreck claims.",
    image: UberLyft,
    imageAlt: "Uber Lyft",
  },
  {
    title: "DWI Wrecks",
    description: "Holding drunk drivers accountable for the damage they cause.",
    image: dwi,
    imageAlt: "Driving While Intoxicated",
  },
  {
    title: "Motorcycle Wrecks",
    description:
      "Protecting motorcycle riders after serious wrecks on the road.",
    image: motorcycle,
    imageAlt: "Motorcycle Wrecks",
  },
  {
    title: "Workplace Injuries",
    description:
      "Supporting injured workers with access to healthcare, and dealing with employment issues throughout this difficult time.",
    image: WorkerPlace,
    imageAlt: "Worker Place Injuries",
  },
  {
    title: "Traumatic Brain Injuries",
    description:
      "Experience representation for victims of life-changing brain injuries.",
    image: BrainInjury,
    imageAlt: "Traumatic Brain Injuries",
  },
  {
    title: "Catastrophic Injuries",
    description:
      "Dedicated advocacy for those suffering permanent, life-altering injuries.",
    image: catastrophic,
    imageAlt: "Catastrophic Injuries",
  },
  {
    title: "Wrongful Death",
    description:
      "Compassionate legal support for families who have lost loved ones.",
    image: wrongful,
    imageAlt: "Wrongful Death",
  },
];

export default function PracticeAreas() {
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    // Toggle the active card - if it's already active, deactivate it
    setActiveCardIndex(activeCardIndex === index ? null : index);
  };

  return (
    <div className="w-full h-full relative z-10">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 leading-10 text-lg font-bold tracking-widest">
        {allAreas.map((area, index) => (
          <div
            key={area.title}
            className={`${styles.newsCard} ${
              index === allAreas.length - 1 && allAreas.length % 2 !== 0
                ? "md:col-span-2 lg:col-span-1"
                : ""
            } ${activeCardIndex === index ? styles.active : ""}`}
            onClick={() => handleCardClick(index)}
          >
            <div className={styles.newsCard_card_link}></div>
            <Image
              className={styles.newsCard_image}
              src={area.image}
              alt={area.imageAlt}
            />
            <div className={styles.newsCard_text_wrapper}>
              <h2 className={styles.newsCard_title}>{area.title}</h2>
              <div className={`${styles.newsCard_detailsWrapper} ${activeCardIndex === index ? styles.mobileActive : ""}`}>
                <p className={styles.newsCard_excerpt}>{area.description}</p>
                <div className="flex items-center mr-6 gap-2 mt-4 text-sm">
                  {/* <h4>Learn More</h4> */}
                  {/* <FaAngleRight /> */}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
