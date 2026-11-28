"use client";

import Image from "next/image";
import logo from "@/public/images/centeredlogo.svg";
import houston from "@/public/images/houston.jpg";
import principal from "@/public/images/principal-office.jpg";
import austin from "@/public/images/austin-office.jpg";
import corpusChristi from "@/public/images/corpus-christi-office.jpg";
import odessa from "@/public/images/odessa-office.jpg";
import dallas from "@/public/images/dallas-office.jpg";
import sanAntonio from "@/public/images/san-antonio-office.jpg";
import beaumont from "@/public/images/beaumont-office.jpg";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import ContactUsForm from "./ContactUsForm";
import { usePathname } from "next/navigation";

const locations = [
  {
    name: "Houston Office",
    subtitle: "Principle Location",
    address: "3730 Kirby Drive, Suite 1030",
    city: "Houston, TX 77098",
    phone: "(833) 667-7355",
    image: principal,
  },
  {
    name: "Beaumont Office",
    address: "3730 Kirby Drive, Suite 1030",
    city: "Houston, TX 77098",
    phone: "(833) 667-7355",
    image: beaumont,
  },
  {
    name: "Corpus Christi Office",
    address: "3730 Kirby Drive, Suite 1030",
    city: "Houston, TX 77098",
    phone: "(833) 667-7355",
    image: corpusChristi,
  },
  {
    name: "Odessa Office",
    address: "3730 Kirby Drive, Suite 1030",
    city: "Houston, TX 77098",
    phone: "(833) 667-7355",
    image: odessa,
  },
  {
    name: "Dallas Office",
    address: "3730 Kirby Drive, Suite 1030",
    city: "Houston, TX 77098",
    phone: "(833) 667-7355",
    image: dallas,
  },
  {
    name: "San Antonio Office",
    address: "3730 Kirby Drive, Suite 1030",
    city: "Houston, TX 77098",
    phone: "(833) 667-7355",
    image: sanAntonio,
  },
  {
    name: "Austin Office",
    address: "3730 Kirby Drive, Suite 1030",
    city: "Houston, TX 77098",
    phone: "(833) 667-7355",
    image: austin,
  },
  {
    name: "Laredo Office",
    address: "3730 Kirby Drive, Suite 1030",
    city: "Houston, TX 77098",
    phone: "(833) 667-7355",
    image: houston,
  },
];

export default function Footer() {
  const pathname = usePathname();

  // Do not show footer on motor vehicle wreck page
  if (pathname === "/motor-vehicle-wreck") {
    return null;
  }

  return (
    <div className="w-full flex flex-col items-center bg-[#101010]">
      <div className="w-full text-white">
        <div className="w-full px-5 md:px-10 xl:px-20 flex justify-center items-center flex-col lg:flex-row lg:items-start lg:justify-between py-16 border-b border-[#3f3f3f] leading-[40px]">
          <h3 className="mb-12 xl:mb-0 text-center lg:text-start text-3xl md:text-5xl tracking-tighter leading-14 pr-6 font-medium">
            Office Locations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {locations.map((location) => (
              <div key={location.name}>
                <Image src={location.image} alt="Principal Office" />
                <div className="-translate-y-4 ml-4 z-10">
                  <h4 className="text-xl md:text-3xl mb-2 md:mb-4">
                    {location.name}
                  </h4>
                  {location.subtitle && (
                    <p className="text-lg mb-2 md:mb-4 -mt-4 text-[#dedede]">
                      {location.subtitle}
                    </p>
                  )}
                  <p className="times text-sm md:text-lg leading-normal text-[#dedede]">
                    {location.address}
                  </p>
                  <p className="times text-sm md:text-lg text-[#dedede]">
                    {location.city}
                  </p>
                  <Link
                    className="times text-sm md:text-md font-bold tracking-wider text-[#dedede] mt-2"
                    href="tel:+18336677355"
                  >
                    {location.phone}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {pathname !== "/contact-us" && (
          <div className="p-4 md:p-20 border-b border-[#3f3f3f]">
            <ContactUsForm />
          </div>
        )}

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-[30px] 2xl:gap-[82px] gap-y-12 justify-between py-16">
          <div className="flex flex-col items-center md:items-start gap-4 pl-0 md:pl-10 xl:pl-20">
            <h3 className="text-2xl">Quick Links</h3>
            <Link href="/" className="tracking-wider uppercase">
              Home
            </Link>
            {/* <Link href="#our-team" className="tracking-wider uppercase">
              Our Team
            </Link> */}
            <Link href="/our-results" className="tracking-wider uppercase">
              OUR RESULTS
            </Link>
            <Link href="#awards" className="tracking-wider uppercase">
              AWARDS & HONORS
            </Link>
            <Link href="#testimonials" className="tracking-wider uppercase">
              CLIENT STORIES
            </Link>
            <Link
              href="/contact-us"
              className="tracking-wider uppercase"
            >
              CONTACT US
            </Link>
          </div>
          <div className="flex flex-col items-center gap-8 justify-center">
            <Image src={logo} alt="Principal Office" />
            <p className="text-sm text-center">
              © {new Date().getFullYear()} The Morrell Law Firm.
              <br /> All Rights Reserved.
            </p>
          </div>
          <div className="flex flex-col md:items-end ml-12 md:ml-0">
            <div className="bg-[#061333] border-l-[3px] border-white py-6 pl-10 lg:pl-20 pr-10 lg:pr-20 2xl:pr-40 mb-12 tracking-wider">
              <h4 className="font-medium mb-1 text-lg">
                100% Free Consultation
              </h4>
              <Link
                href="tel:+18336677355"
                className="md:text-lg xl:text-2xl 2xl:text-3xl font-medium"
              >
                (833) 667-7355
              </Link>
            </div>
            <div className="flex justify-center md:justify-end gap-3 lg:gap-6 text-2xl mr-12 md:mr-10 xl:mr-20">
              <p className="text-base">Follow Us</p>
              <Link
                href="https://www.youtube.com/channel/UCnv3y8APXnhedKljIxj91RA"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaYoutube className="hover:text-[#124ac3] transition-colors" />
              </Link>
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF className="hover:text-[#124ac3] transition-colors" />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn className="hover:text-[#124ac3] transition-colors" />
              </Link>
              <Link
                href="https://www.instagram.com/morrellfirm/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <AiFillInstagram className="hover:text-[#124ac3] transition-colors" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#0F0F0F] flex justify-center">
        <div className="w-[90%] max-w-[1800px] h-fit xl:pt-12 pb-12">
          <div className="flex flex-col lg:flex-row justify-between gap-4 lg-gap-24">
            <div className="flex gap-2 text-sm min-w-fit text-white">
              <Link href="/privacy-policy" className="hover:text-white">
                Terms and Conditions &<br />Privacy Policy
              </Link>
              <p className="text-[#909090]">|</p>
              <Link href="/sitemap.xml" className="hover:text-white">
                Site Map
              </Link>
            </div>
            <div className="text-sm text-[#909090]">
              <p>
                The information on this website is for general information
                purposes only. Nothing on this site should be taken as legal
                advice for any individual case or situation. This information is
                not intended to create, and receipt or viewing does not
                constitute, an attorney-client relationship.
              </p>
              <p className="py-3">
                The verdicts and settlements listed on this site are intended to
                be representative of cases handled by The Morrell Law Firm,
                PLLC. These listings are not a guarantee or prediction of the
                outcome of any other claims
              </p>
              <Link
                href="https://thecaselygroup.com"
                className="hover:text-white"
              >
                Powered by The Casely Group
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
