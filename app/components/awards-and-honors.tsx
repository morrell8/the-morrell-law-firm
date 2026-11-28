import Image from "next/image";

import { FaAngleRight } from "react-icons/fa6";
import AwardThree from "@/public/images/award-3.png";
import Top100 from "@/public/images/award-3.png";
import SuperLawyers from "@/public/images/super-lawyers.png";
import OnePercent from "@/public/images/one-percent.png";
import Prosecuting from "@/public/images/prosecuting.png";
import MultiMillionDollar from "@/public/images/multi-million.png";
import Under40 from "@/public/images/under-40.png";
import TexasBarFellow from "@/public/images/texas-bar-fellow.webp";
import Trucking from "@/public/images/trucking-top-10.png";

const awards = [
  {
    src: OnePercent,
    alt: "Top One Percent of America's Most Honored Professionals",
  },
  { src: AwardThree, alt: "Million Dollar Advocates Forum" },
  { src: Trucking, alt: "Trucking Top 10" },
  { src: SuperLawyers, alt: "Super Lawyers Rising Stars" },
  { src: Under40, alt: "Top 40 Under 40 Trial Lawyers" },
  { src: Prosecuting, alt: "Texas District & County Attorneys Association" },
  { src: TexasBarFellow, alt: "Texas Bar Foundation Fellow" },
  { src: MultiMillionDollar, alt: "Multi-Million Dollar Advocates Forum" },
];

export default function AwardsAndHonors() {
  return (
    <section
      id="awards"
      className="w-full min-h-screen flex flex-col items-center justify-end md:justify-center bg-no-repeat bg-cover sm:bg-cover bg-sunset_mobile lg:bg-sunset relative"
    >
      <div className="w-full md:w-5/6 md:max-w-[1600px] px-5 md:px-0 md:pt-40 pb-11 md:pb-40 flex justify-end">
        <div className="flex flex-col w-full md:w-3/5">
          <div className="flex flex-col text-white gap-8 items-center md:items-start">
            <h2 className="text-3xl md:text-6xl leading-[1.2em] tracking-tighter pt-16 lg:pt-0">
              Awards & Honors
            </h2>
            <p className="times text-lg sm:block hidden leading-8">
              Throughout our journey, we have been recognized for our excellence
              and dedication to quality. Our passion for creating exceptional
              experiences has resulted in numerous prestigious industry awards.
              Each recognition reflects our unwavering commitment to innovation
              and excellence in everything we do. These awards are not just
              symbols of our success, but also a testament to the hard work and
              dedication of our team.
            </p>
            <p className="times text-xl leading-8 -mt-[8px]">
              We are honored to share these achievements that validate our
              mission to deliver outstanding results and set new industry
              standards.
            </p>
            <div className="w-full grid grid-cols-4 grid-rows-2 lg:grid-cols-4 lg:grid-rows-2 sm:grid-cols-3 sm:grid-rows-3 gap-6 md:gap-8 place-items-center">
              {awards.map((award, index) => (
                <Image
                  key={index}
                  src={award.src}
                  alt={award.alt}
                  className="max-w-[90px] sm:max-w-[100px] md:max-w-[140px] xl:max-w-[160px] object-contain hover:scale-105 transition-transform duration-300"
                />
              ))}
            </div>
            {/* <button className={styles.button}>
              SEE ALL AWARDS <FaAngleRight className="text-base ml-2" />
            </button> */}
            {/* <div className="cursor-pointer text-sm lg:text-md absolute bottom-0 lg:right-0 z-20 flex justify-center items-center lg:mr-6 gap-2 pb-12">
              <h4 className="mt-1">SEE ALL AWARDS</h4>
              <FaAngleRight />
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
