import Image from "next/image";

import Building from "@/public/images/building-bg.png";

export default function OurResults() {
  return (
    <section className="w-full flex flex-col items-center bg-gradient-to-b from-[#000] to-[#0F0F0F]">
      <Image src={Building} alt="building" />
      <div className="w-5/6 max-w-[1600px]">
        <div className="flex py-28 justify-between">
          <div className="flex flex-col gap-6 w-2/5"></div>
          <div className="flex flex-col gap-6 w-3/5 -mt-[40rem]">
            <div className="flex flex-col gap-8 pt-6">
              <div className="flex flex-col gap-8 px-14 pt-6">
                <p className="text-[40px] font-thin -mb-4">
                  Our Houston, TX Injury Attorneys Have Been Voted Best Lawyers
                  in America
                </p>
                <p className=" font-light leading-10 text-xl">
                  When you face the world&apos;s largest companies, it&apos;s
                  part of their playbook to outnumber you with lawyers. But
                  these lawyers, no matter how many, don&apos;t intimidate us.
                  Even in the face of the biggest challenges, our team of top
                  Houston personal injury lawyers consistently wins historic
                  victories on behalf of our clients. When clients are like
                  family, you help them by winning.
                </p>
                <button className="transition ease-in-out bg-blue-700 hover:bg-amber-600 duration-300 py-5 px-8 w-fit tracking-widest shadow-2xl">
                  SEE OUR RESULTS
                </button>
              </div>
              <div className="bg-blue-700 py-12 px-14 shadow-2xl mt-8 flex flex-col items-center">
                <p className="text-xl">Our Victories</p>
                <p className="text-8xl leading-[1.4em] text-center mt-4">
                  $8 Billion
                </p>
                <p className="text-5xl leading-[1.4em] mb-6 text-center -mt-4">
                  Top 3 Largest Jury Verdict in U.S. History
                </p>
                <button className="transition ease-in-out border border-white hover:bg-white hover:text-blue-800 duration-300 py-5 px-8 w-fit tracking-widest shadow-2xl">
                  READ THIS STORY
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
