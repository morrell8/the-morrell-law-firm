import Image from "next/image";
import bgImage from "@/public/images/contact-us.jpg";
import Form from "../components/global/form";
import ContactUsForm from "../components/global/ContactUsForm";

export default function ContactUsPage() {
  return (
    <section className="w-full h-fit bg-[#101010]">
      <div className="w-full h-fit flex flex-col items-center">
        <div className="w-full pt-24 pb-48 flex flex-col items-center gap-2 relative">
          <h1 className="text-6xl z-10">Contact Us</h1>
          <p className="text-base md:text-lg not-italic font-normal leading-[160%] font-times text-center z-10 tracking-wider">
            Schedule your free consultation today
          </p>
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={bgImage}
              alt="Contact Us"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        <div className="px-4 md:px-0 w-full flex justify-center">
          <div className="bg-[rgba(7,26,68,1)] w-full md:w-[98%] xl:w-5/6 px-4 md:px-10 pb-10 pt-10 md:pt-20 flex flex-col items-center -translate-y-20 -mb-20">
            <ContactUsForm />
          </div>

        </div>
      </div>
    </section>
  );
}
