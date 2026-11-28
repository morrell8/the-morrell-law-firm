"use client";
import React from "react";
import Image from "next/image";

// Components
import Office from "@/public/images/office-photo.png";

export default function MissionStatement() {
  return (
    <div className="w-full h-screen flex flex-col items-center pt-24 relative px-5 lg:px-0">
      <Image
        className="absolute top-0 left-0 w-full h-full object-cover "
        src={Office}
        alt="Morrell Law Firm"
      />

      <div className="w-[92%] absolute bottom-0 z-20 flex flex-col items-center gap-8">
        <h2 className="text-3xl text-center md:text-4xl">
          Our Mission Statement
        </h2>
        <p className="times text-md sm:text-lg -mt-3 pb-11 text-center max-w-[640px]">
          We serve people who are physically and emotionally injured as a result
          of injustice. We are serious about treating our clients like family.
          Every person at this firm has a fire inside of them to be the best at
          what they do so they can better serve others.
        </p>
      </div>

      <div className="w-full h-[900px] bg-gradient-to-t from-[rgb(16,16,16)] to-[rgba(16,16,16,0)] bottom-0 left-0 flex justify-between items-center z-10 absolute"></div>
    </div>
  );
}
