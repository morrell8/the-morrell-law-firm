import Image from "next/image";

import TrackRecord from "@/public/images/track-record.jpg";

export default function ATrackRecord() {
  return (
    <section className="w-full flex flex-col items-center">
      <div className="w-full">
        <div className="flex pt-12 justify-between">
          <div className="flex flex-col justify-center gap-6 w-2/5">
            <div className="flex flex-col gap-10 px-14">
              <p className="text-[50px] font-thin">
                A Track Record of Winning Cases
              </p>
              <div className="bg-white rounded-full h-[2px] w-[150px]"></div>
              <p className="times font-light leading-10 text-xl">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis. Sed ut perspiciatis unde omnis
                iste natus error sit voluptatem accusantium doloremque
                laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
                veritatis.
              </p>
              {/* <button className="transition ease-in-out bg-[#071A44] border border-solid border-[#FFF] hover:bg-[#071A44] duration-300 py-4 px-10 mt-2 w-fit tracking-[3px] shadow-2xl uppercase text-md mb-5">
                SEE MORE
              </button> */}
            </div>
          </div>
          <div className="flex flex-col gap-6 w-4/5 h-screen">
            <Image
              className="w-full h-full object-cover"
              src={TrackRecord}
              alt="building"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
