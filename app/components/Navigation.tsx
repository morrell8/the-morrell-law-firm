"use client";
import { Fragment, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
// import useLockedBody from "@/hooks/useLockedBody";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/images/logo.svg";
import Lettering from "@/public/images/morrell-law-firm-lettering.png";
import classNames from "classnames";
import { motion } from "framer-motion";

import styles from "@/styles/Navigation.module.css";

const navigation = [
  { name: "Our Results", href: "/our-results" },
  { name: "Client Stories", href: "/#stories" },
  { name: "Awards & Honors", href: "/#awards" },
  { name: "Testimonials", href: "/#testimonials" },
  {
    name: "Specialize in 18 Wheeler & Commercial Truck Wrecks",
    href: "/#truck-wrecks",
  },
];

export default function Navigation() {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // useLockedBody(isOpen);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const nav = document.querySelector("nav");
      if (nav && !nav.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <nav className={isOpen ? styles.navigation_open : styles.navigation}>
      {/* Logo Area */}
      <div className={styles.logo_container}>
        <Link href="/">
          <Image src={Logo} alt="Morrell Law Firm" width={250} />
        </Link>
        {/* <Image src={Lettering} alt="Morrell Law Firm" /> */}
      </div>

      {/* Links */}
      <div className={styles.links_container}>
        <div className={styles.top_level}>
          <Link href="/">Home</Link>
          <Link href="/contact-us">Contact Us</Link>
        </div>
        <div className={styles.bottom_level}>
          {navigation.map((item) => (
            <Link key={item.name} href={item.href}>
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Contact Box */}
      <div className={styles.contact_box}>
        <p className="times flex">
          <span className="hidden lg:block mr-2">100%</span>Free Consultation
        </p>
        <Link className="times" href="tel:+18336677355">
          (833) 667-7355
        </Link>
      </div>

      <div className="w-full flex lg:hidden justify-between">
        <div className={styles.logo_container_mobile}>
          <Image src={Logo} alt="Morrell Law Firm" width={250} />
        </div>

        <button className="transition-all rounded-md duration-300 group">
          <div
            className="relative h-[36px] w-[36px] flex items-center justify-between bg-transparent"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span
              className={classNames(
                "block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-0.5 bg-white transition-all duration-300",
                isOpen ? "rotate-45" : "-translate-y-2"
              )}
            />
            <span
              className={classNames(
                "block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-0.5 bg-white transition-all duration-300",
                isOpen && "opacity-0"
              )}
            />
            <span
              className={classNames(
                "block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-0.5 bg-white transition-all duration-300",
                isOpen ? "-rotate-45" : "translate-y-1.5"
              )}
            />
          </div>
        </button>
      </div>
      {isOpen && (
        <motion.div
          className={styles.links_container_mobile}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.divider}></div>
          <Link href="/contact-us" onClick={() => setIsOpen(false)}>
            Contact Us
          </Link>
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/motor-vehicle-wreck#form"
            onClick={() => setIsOpen(false)}
          >
            Get a Free Consultation
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
