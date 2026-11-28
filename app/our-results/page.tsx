"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import Image from "next/image";
import { useState } from "react";
import { MdFullscreen, MdClose } from "react-icons/md";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const results = [
  {
    images: [
      "/images/our-results/result01.png",
      "/images/our-results/result02.jpeg",
    ],
    type: "Settlement",
    value: "$7,000,000.00",
    description: "Commercial Truck Wreck: Cervical Fusion Surgery",
    numbers: [
      "Attorney Fee: $2,800,000.00",
      "Expenses: $26,830.92",
      "Medical Expenses: $541,870.91",
      "Net Payment To Client: $3,519,283.24",
    ],
    synopsis:
      "Company vehicle ran a stop sign and t-boned our client crushing his car.",
  },
  {
    images: [
      "/images/our-results/result03.png",
      "/images/our-results/result05.jpeg",
    ],
    type: "Settlement",
    value: "$3,000,000.00",
    description: "18 Wheeler Wreck: Traumatic Brain Injury",
    numbers: [
      "Attorney Fee: $1,096,687.99",
      "Expenses: $49,500.09",
      "Medical Expenses: $25,995.40",
      "Net Payment To Client: $1,827,816.52",
    ],
    synopsis:
      "Fatigued and tired an 18 wheeler smashed into the back of our clients vehicle with her very young daughter in the back seat suffering a traumatic brain injury.",
  },
  {
    images: [
      "/images/our-results/result06.png",
      "/images/our-results/result07.jpg",
      "/images/our-results/result08.jpeg",
    ],
    type: "Settlement",
    value: "$1,600,000.00",
    description: "Commercial Truck Wreck: Lumbar Microdiscectomy Surgery",
    numbers: [
      "Attorney Fee: $640,000.00",
      "Expenses: $34,574.01",
      "Medical Expenses: $165,040.87",
      "Net Payment To Client: $813,196.50",
    ],
    synopsis:
      "Box truck failed to slow down in rainy weather and slammed into the back of our client's vehicle.",
  },
  {
    images: [
      "/images/our-results/result09.png",
      "/images/our-results/result10.jpeg",
      "/images/our-results/result11.jpeg",
    ],
    type: "Settlement",
    value: "$1,000,000.00",
    description: "Oil Field Explosion: 2nd Degree Facial Burns",
    numbers: [
      "Attorney Fee: $400,000.00",
      "Expenses: $42,577.82",
      "Medical Expenses: $16,090.50",
      "Net Payment To Client: $541,331.68",
    ],
    synopsis:
      "Oil well caught fire exploding into our clients face. He suffered bad burns on his entire face.",
  },
  {
    images: [
      "/images/our-results/result12.png",
      "/images/our-results/result13.jpeg",
      "/images/our-results/result14.jpeg",
    ],
    type: "Settlement",
    value: "$994,955.18",
    description: "Commercial Vehicle Wreck: Lumbar Fusion L4-L5 - L5-S1",
    numbers: [
      "Attorney Fee: $397,982.07",
      "Expenses: $39,256.35",
      "Medical Expenses: $231,757.00",
      "Net Payment To Client: $325,959.76",
    ],
    synopsis: "Company vehicle rear-ended our client in the merge lane.",
  },
  {
    images: [
      "/images/our-results/results-985k.png",
      "/images/our-results/result17.jpeg",
      "/images/our-results/result18.jpeg",
    ],
    type: "Settlement",
    value: "$985,224.91",
    description: "Commercial Truck Wreck: Child Death",
    numbers: [
      "Attorney Fee: $394,089.96",
      "Expenses: $3,184.55",
      "Medical Expenses: $47,956.47",
      "Net Payment To Client: $539,993.93",
    ],
    synopsis:
      "Company vehicle slammed into the back of a school bus causing it to flip over. Our client died in the wreck.",
  },
  {
    images: ["/images/our-results/result-new-2.png"],
    type: "Settlement",
    value: "$946,926.30",
    description: "Commercial Truck Wreck: Lumbar Laminectomy",
    numbers: [
      "Attorney Fee: $378,770.52",
      "Expenses: $6,833.54",
      "Medical Expenses: $138,248.00",
      "Net Payment To Client: $423,074.24",
    ],
    synopsis: "Company vehicle side-swiped our client.",
  },
  {
    images: [
      "/images/our-results/result-new-1.png",
      "/images/our-results/result21.jpeg",
    ],
    type: "Settlement",
    value: "$850,000.00",
    description: "18 Wheeler Wreck: Lumbar Interbody Fusion",
    numbers: [
      "Attorney Fee: $340,000.00",
      "Expenses: $9,154.85",
      "Medical Expenses: $161,621.45",
      "Net Payment To Client: $339,023.73",
    ],
    synopsis: "18 Wheeler side swiped our client.",
  },
  {
    images: [
      "/images/our-results/result22.png",
      "/images/our-results/result23.jpeg",
      "/images/our-results/result24.jpeg",
      "/images/our-results/result25.jpeg",
    ],
    type: "Settlement",
    value: "$847,410.82",
    description: "Commercial Truck Wreck: Cervical Fusion Surgery",
    numbers: [
      "Attorney Fee: $338,964.32",
      "Expenses: $26,481.23",
      "Medical Expenses: $131,013.69",
      "Net Payment To Client: $350,951.57",
    ],
    synopsis:
      "Company vehicle ran the red light crossing over lanes and ran into our client's vehicle in a head-on collision. His best friend died in the wreck and caused him to have a cervical fusion surgery.",
  },
];

export default function OurResults() {
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  return (
    <div className="w-full py-8 lg:py-20 max-w-[1600px] mx-auto px-4 md:px-6 mt-[84px]">
      {fullscreenImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setFullscreenImage(null)}
            className="absolute top-6 right-6 bg-black/50 p-3 rounded-full hover:bg-black/70 transition-colors z-[60]"
            aria-label="Fechar"
          >
            <MdClose className="w-8 h-8 text-white" />
          </button>
          <div className="w-full h-full max-w-[1600px] relative">
            <Swiper
              modules={[Pagination, Navigation]}
              pagination={{
                clickable: true,
              }}
              navigation
              spaceBetween={0}
              slidesPerView={1}
              className="w-full h-full"
              initialSlide={results.findIndex((result) =>
                result.images.includes(fullscreenImage)
              )}
            >
              {results.flatMap((result) =>
                result.images.map((image, imageIndex) => (
                  <SwiperSlide key={imageIndex} className="relative">
                    <Image
                      src={image}
                      alt={`Fullscreen image ${imageIndex + 1}`}
                      className="w-screen h-screen object-contain"
                      sizes="100vw"
                      fill
                      quality={100}
                      priority
                    />
                  </SwiperSlide>
                ))
              )}
            </Swiper>
          </div>
        </div>
      )}

      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: white;
          scale: 0.5;
        }
      `}</style>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-8 md:gap-y-14">
        {results.map((result, index) => (
          <div
            key={index}
            className="w-full flex flex-col items-center bg-[#0B1838]"
          >
            <div className="w-full h-[220px] sm:h-[400px] relative overflow-hidden">
              <Swiper
                modules={[Pagination, Navigation]}
                pagination={{
                  clickable: true,
                }}
                navigation
                spaceBetween={0}
                slidesPerView={1}
                className="w-full h-full"
              >
                {result.images.map((image, imageIndex) => (
                  <SwiperSlide key={imageIndex} className="relative">
                    <Image
                      src={image}
                      alt={`Result ${index + 1} - Image ${imageIndex + 1}`}
                      className="object-cover object-top"
                      fill
                    />
                    <button
                      onClick={() => setFullscreenImage(image)}
                      className="absolute bottom-4 right-4 bg-black/50 p-2 rounded-full hover:bg-black/70 transition-colors"
                      aria-label="fullscreen"
                    >
                      <MdFullscreen className="w-5 h-5 text-white" />
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="px-3 py-7 flex flex-col gap-1 text-center">
              <h3 className="text-xl md:text-2xl -mb-1 friz">{result.description}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
