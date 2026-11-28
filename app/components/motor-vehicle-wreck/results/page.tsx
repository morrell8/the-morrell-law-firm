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
  {
    images: [
      "/images/our-results/result10.png",
      "/images/our-results/result10-1.jpeg",
      "/images/our-results/result10-2.jpg",
    ],
    type: "Settlement",
    value: "595,000.00",
    description: "18 Wheeler Wreck: Lumbar Laminectomy",
    numbers: [
      "Attorney Fee: $238,000.00",
      "Expenses: $12,669.94",
      "Medical Expenses: $1120,193.00",
      "Net Payment To Client: $224,137.16",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result51.png",
      "/images/our-results/result51-2.jpg",
      "/images/our-results/result51-5.jpg",
      "/images/our-results/result51-7.jpg",
    ],
    type: "Settlement",
    value: "500,000.00",
    description: "Commercial Truck Wreck: Cervical & Lumbar Injuries",
    numbers: [
      "Attorney Fee: $200,000.00",
      "Expenses: $13,357.00",
      "Medical Expenses: $37,773.02",
      "Net Payment To Client: $248,869.98",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result52.png",
      "/images/our-results/result52-1.jpg",
    ],
    type: "Settlement",
    value: "500,000.00",
    description: "Commercial Truck Wreck: Cervical Spine Injury",
    numbers: [
      "Attorney Fee: $200,000.00",
      "Expenses: $7,977.65",
      "Medical Expenses: $70,816.00",
      "Net Payment To Client: $208,141.35",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result53.png",
      "/images/our-results/result53-3.jpg",
    ],
    type: "Settlement",
    value: "462,000.00",
    description: "18 Wheeler Wreck: Lumbar Spine Injuries",
    numbers: [
      "Attorney Fee: $185,000.00",
      "Expenses: $27,962.51",
      "Medical Expenses: $94,390.66",
      "Net Payment To Client: $155,146.83",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result54.png",
      "/images/our-results/result54-1.jpg",
    ],
    type: "Settlement",
    value: "450,000.00",
    description: "18 Wheeler Wreck: Lumbar Spine Injuries",
    numbers: [
      "Attorney Fee: $180,000.00",
      "Expenses: $7,154.80",
      "Medical Expenses: $44,625.00",
      "Net Payment To Client: $218,220.20",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result55.png",
      "/images/our-results/result55-1.jpg",
    ],
    type: "Settlement",
    value: "425,000.00",
    description: "18 Wheeler Wreck: Lumbar Spine Injuries",
    numbers: [
      "Attorney Fee: $170,000.00",
      "Expenses: $7,602.36",
      "Medical Expenses: $49,876.00",
      "Net Payment To Client: $197,521.64",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result56.png",
      "/images/our-results/result56-1.jpg",
      "/images/our-results/result56-2.jpg",
    ],
    type: "Settlement",
    value: "399,000.00",
    description: "18 Wheeler Wreck: Cervical Spine Injuries",
    numbers: [
      "Attorney Fee: $159,600.00",
      "Expenses: $11,374.58",
      "Medical Expenses: $42,316.54",
      "Net Payment To Client: $185,708.88",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result57.png",
    ],
    type: "Settlement",
    value: "375,000.00",
    description: "18 Wheeler Wreck: Cervical Spine Injuries",
    numbers: [
      "Attorney Fee: $150,000.00",
      "Expenses: $7,213.74",
      "Medical Expenses: $57,200.00",
      "Net Payment To Client: $160,586.26",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result58.png",
      "/images/our-results/result58-1.jpg",
    ],
    type: "Settlement",
    value: "375,000.00",
    description: "18 Wheeler Wreck: Lumbar & Cervical Injuries",
    numbers: [
      "Attorney Fee: $150,000.00",
      "Expenses: $17,631.74",
      "Medical Expenses: $22,274.17",
      "Net Payment To Client: $185,094.09",
    ],
    synopsis: "",
  },
  {
    images: [
      "/images/our-results/result59.png",
      "/images/our-results/result59-1.jpg",
      "/images/our-results/result59-2.jpg",
    ],
    type: "Settlement",
    value: "375,000.00",
    description: "Commercial Truck Wreck: Traumatic Brain Injury",
    numbers: [
      "Attorney Fee: $150,000.00",
      "Expenses: $2,536.85",
      "Medical Expenses: $59,280.00",
      "Net Payment To Client: $163,183.15",
    ],
    synopsis: "",
  },
  {
  images: [
    "/images/our-results/result60.png",
    "/images/our-results/result60-1.png"
  ],
  type: "Settlement",
  value: "350,000.00",
  description: "Commercial Truck Wreck: Cervical Spine Injuries",
  numbers: [
    "Attorney Fee: $140,000.00",
    "Expenses: $3,469.56",
    "Medical Expenses: $42,638.25",
    "Net Payment To Client: $163,892.19"
  ],
  synopsis: ""
  },
  {
  images: [
    "/images/our-results/result61.png",
    "/images/our-results/result61-1.jpg",
    "/images/our-results/result61-2.jpg",
  ],
  type: "Settlement",
  value: "330,000.00",
  description: "Commercial Truck Wreck: Lumbar Laminectomy",
  numbers: [
    "Attorney Fee: $132,000.00",
    "Expenses: $7,840.15",
    "Medical Expenses: $89,075.00",
    "Net Payment To Client: $101,048.85"
  ],
  synopsis: ""
  },
  {
    images: [
      "/images/our-results/result62.png",
      "/images/our-results/result62-1.png",
      "/images/our-results/result62-3.png",
    ],
    type: "Settlement",
    value: "310,000.00",
    description: "18 Wheeler Wreck: Cervical Spine Injuries",
    numbers: [
      "Attorney Fee: $124,000.00",
      "Expenses: $6,126.26",
      "Medical Expenses: $31,624.00",
      "Net Payment To Client: $148,249.74"
    ],
    synopsis: ""
  },
  {
  images: [
    "/images/our-results/result63.png",
    "/images/our-results/result63-1.png",
  ],
  type: "Settlement",
  value: "300,000.00",
  description: "18 Wheeler Wreck: Cervical Spine Injuries",
  numbers: [
    "Attorney Fee: $120,000.00",
    "Expenses: $5,046.80",
    "Medical Expenses: $27,575.00",
    "Net Payment To Client: $147,378.20"
  ],
  synopsis: ""
  },
  {
  images: [
    "/images/our-results/result64.png",
    "/images/our-results/result64-1.png",
  ],
  type: "Settlement",
  value: "300,000.00",
  description: "Commercial Truck Wreck: Lumbar & Cervical Spine Injuries",
  numbers: [
    "Attorney Fee: $120,000.00",
    "Expenses: $667.02",
    "Medical Expenses: $12,403.24",
    "Net Payment To Client: $166,929.74"
  ],
  synopsis: ""
  },
  {
  images: [
    "/images/our-results/result65.png",
    "/images/our-results/result65-1.png",
    "/images/our-results/result65-2.png"
  ],
  type: "Settlement",
  value: "300,000.00",
  description: "Commercial Truck Wreck: Lumbar Spine Injuries",
  numbers: [
    "Attorney Fee: $120,000.00",
    "Expenses: $11,236.55",
    "Medical Expenses: $39,500.00",
    "Net Payment To Client: $129,263.45"
  ],
  synopsis: ""
  },
  {
  images: [
    "/images/our-results/result66.png",
    "/images/our-results/result66-1.png",
    "/images/our-results/result66-2.png"
  ],
  type: "Jury Verdict",
  value: "299,000.00",
  description: "Car Wreck: Lumbar & Cervical Injuries",
  numbers: [
    "Attorney Fee: $199,600.00",
    "Expenses: $8,221.82",
    "Medical Expenses: $12,321.54",
    "Net Payment To Client: $158,856.64"
  ],
  synopsis: ""
  },
  {
    images: [
        "/images/our-results/result67.png",
        "/images/our-results/result67-1.png",
    ],
    type: "Settlement",
    value: "250,000.00",
    description: "18 Wheeler Wreck: Lumbar Spine Injuries",
    numbers: [
        "Attorney Fee: $100,000.00",
        "Expenses: $2,109.44",
        "Medical Expenses: $39,877.85",
        "Net Payment To Client: $108,012.71",
    ],
    synopsis: "",
  },
  {
    images: [
        "/images/our-results/result68.png",
        "/images/our-results/result68-1.png",
        "/images/our-results/result68-2.png",
    ],
    type: "Settlement",
    value: "250,000.00",
    description: "Car Wreck: Lumbar Spine Injuries",
    numbers: [
        "Attorney Fee: $100,000.00",
        "Expenses: $11,286.31",
        "Medical Expenses: $57,050.50",
        "Net Payment To Client: $81,663.19",
    ],
    synopsis: "",
  },
  {
    images: [
        "/images/our-results/result69.png",
        "/images/our-results/result69-1.png",
    ],
    type: "Settlement",
    value: "250,000.00",
    description: "Motorcycle Wreck: Groin & Cervical Injuries",
    numbers: [
        "Attorney Fee: $83,252.33",
        "Expenses: $315.90",
        "Medical Expenses: $21,280.50",
        "Net Payment To Client: $145,158.27",
    ],
    synopsis: "",
  },
  {
    images: [
        "/images/our-results/result70.png",
        "/images/our-results/result70-1.jpg",
    ],
    type: "Settlement",
    value: "225,000.00",
    description: "Commercial Truck Wreck: Lumbar Spine Injuries",
    numbers: [
        "Attorney Fee: $90,000.00",
        "Expenses: $500.87",
        "Medical Expenses: $14,791.00",
        "Net Payment To Client: $119,508.13",
    ],
    synopsis: "",
}

];

export default function Results() {
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  return (
    <div className="w-full py-8 max-w-[1600px] mx-auto px-4 md:px-6 mt-12">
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
              <h3 className="text-[clamp(0.2rem,3vw,2rem)] md:text-2xl -mb-1 friz whitespace-nowrap">{result.description}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}