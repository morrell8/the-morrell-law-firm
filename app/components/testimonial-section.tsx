"use client";
import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import ClientStoriesCarousel from "./global/ClientStoriesCarousel";

export default function ClientStorySection() {
  const OPTIONS: EmblaOptionsType = { loop: true };
  const SLIDES = [
    {
      title: "Love Like Victor:",
      subtitle: "School Bus Death",
      description: "In this wreck, there were no seatbelts on that bus, and that's the reason why Victor died.  We have attempted to petition the legislature to make sure that there's seatbelts on all buses in Texas.",
      video:
        "https://cg-bush-and-bush-law.s3.us-east-1.amazonaws.com/Love+Like+Victor+Story.mp4",
    },
    {
      title: "Jesus Pena:",
      subtitle: "Car Wreck Victim",
      description: "His truck ended up flipping five times in this accident, and the parties responsible never wanted to take responsibility for their actions.",
      video:
        "https://cg-bush-and-bush-law.s3.us-east-1.amazonaws.com/Jesus+Pena+Jury+Trial+Story.mp4",
    },
    {
      title: "Brian Robinson:",
      subtitle: "Toll Booth Wreck Victim",
      description: "Brian Robinson survived a tragic toll booth crash caused by a distracted driver, which killed another man. His pickup trailer saved his life, but the accident changed him forever.",
      video:
        "https://cg-bush-and-bush-law.s3.us-east-1.amazonaws.com/Brian+Robinson+Story.mp4",
    },
    {
      title: "Deborah Landin:",
      subtitle: "18 Wheeler Victim",
      description: "Deborah Landin was rear-ended by an 18 wheeler traveling at 40 miles per hour, carrying 18,000 pounds, which crushed the car and necessitated a two-level fusion back surgery.",
      video:
        "https://cg-the-morrell-law-firm.s3.us-east-1.amazonaws.com/Morrell+Law+Firm+_+Client+Testimonial.mp4",
    },
  ];

  return (
    <div id="stories" className="w-full h-screen flex flex-col items-center">
      <ClientStoriesCarousel
        slides={SLIDES}
        options={OPTIONS}
        buttonText="SEE MORE STORIES"
      />

      {/* <div className="w-full h-[300px] bg-gradient-to-t from-[rgb(0,0,0)] to-[rgba(0,0,0,0)] bottom-0 left-0 flex justify-between items-center z-10 absolute"></div> */}
    </div>
  );
}
