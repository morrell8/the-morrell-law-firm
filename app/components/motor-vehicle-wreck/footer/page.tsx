import Link from "next/link";
import Logo from "@/public/images/logo.svg";
import Image from "next/image";

export default function Footer() {
  return (
    <div className="max-w-[100%] lg:max-w-[90%] mx-auto flex flex-col gap-4 px-4 xl:px-0 mt-10 mb-10">
      <div className="flex flex-col gap-2 mt-4">
        <p className="text-base text-white/30 font-times">
          The information on this website is for general purposes only and does
          not constitute legal advice. No attorney-client relationship is
          created by using this site or submitting information through its
          forms. The attorney listings are advertisements and do not imply
          endorsement or referral by any state agency or bar association. No
          certification of specialization is claimed. Past case results do not
          guarantee future outcomes, as each case is unique and must be
          evaluated individually. Use of this site is subject to the Terms and
          Conditions and does not replace the need for personalized legal
          counsel.
          <br />
          <br />
          By using this site, you agree to our Terms and Conditions. This site
          is protected by reCAPTCHA and the Google Privacy Policy and Terms of
          Service apply.
        </p>
      </div>
      <div className="w-full h-[1px] bg-white/30 my-4" />
      <div className="flex flex-col lg:flex-row justify-between items-center">
        <Link href="/">
          <Image src={Logo} alt="Morrell Law Firm" width={250} />
        </Link>
        <p className="text-base text-white/50 font-times text-center lg:text-start mt-5 lg:mt-0">
          © {new Date().getFullYear()} The Morrell Law Firm. All rights reserved.{" "}
          <Link
            className="text-white/80 hover:text-white transition-colors"
            href="https://thecaselygroup.com"
            target="_blank"
          >
            Powered by The Casely Group
          </Link>
        </p>
        <p className="text-base text-white/50 font-times">
          <Link
            className="text-white/80 hover:text-white transition-colors"
            href="https://linktr.ee/morrellfirm"
            target="_blank"
          >
            Morrell Ventures & Websites
          </Link>
        </p>
      </div>
    </div>
  );
}
