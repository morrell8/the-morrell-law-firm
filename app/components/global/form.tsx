"use client";
import Link from "next/link";
import CustomInput from "./forms/custom-input";
import CustomSelect from "./forms/custom-select";
import CustomTextarea from "./forms/custom-textarea";

export default function Form() {
  return (
    <section>
      <form className="w-full min-w-[700px] grid grid-cols-1 gap-6">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CustomInput name="firstName" placeholder="John" label="First Name" />

          <CustomInput name="lastName" placeholder="Doe" label="Last Name" />
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CustomInput
            name="emailAddress"
            placeholder="jonedoe@lawfirm.com"
            label="Email Address"
          />

          <CustomInput
            name="phoneNumber"
            placeholder="(999) 999-9999"
            label="Phone Number"
            mask="(999) 999-9999"
          />
        </div>

        <CustomSelect
          name="caseType"
          label="Case Type"
          options={[
            { label: "Personal Injury", value: "Personal Injury" },
            { label: "Employment Law", value: "Employment Law" },
            { label: "Class Action", value: "Class Action" },
            { label: "Environmental Law", value: "Environmental Law" },
          ]}
        />

        <CustomTextarea
          name="message"
          placeholder="Enter text here..."
          label="Message"
        />
{/* 
        <div className="w-full flex items-start justify-start gap-3 cursor-pointer">
          <div className="w-5 h-5 mt-1 p-0.5 flex-shrink-0 border border-[#8C8C8C]">
            <div className="w-full h-full bg-[#DBB878] transition-all duration-300" />
          </div>

          <p className="text-[#666666]">
            By submitting you agree to our{" "}
            <Link href="#" className="text-[#DBB878] font-bold hover:underline">
              Terms and Conditions
            </Link>{" "}
            and{" "}
            <Link href="#" className="text-[#DBB878] font-bold hover:underline">
              Privacy Policy
            </Link>{" "}
            and you are providing express consent to receive automated
            communications including calls, texts, emails, and/or prerecorded
            messages.
          </p>
        </div> */}

        <div className="w-full flex justify-center">
          <button
            type="submit"
            className="text-[clamp(16px,1.66vw,18px)] mt-6 w-fit py-6 px-10 border border-white text-white disabled:opacity-80 disabled:grayscale disabled:cursor-not-allowed tracking-widest"
          >
            SEND MESSAGE
          </button>
        </div>
      </form>
    </section>
  );
}
