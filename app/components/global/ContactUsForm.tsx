"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { submitContactForm } from "@/app/actions/forms";
import { useGetClientInfo } from "../../hooks/useGetClientInfo";
import { Tracking } from "../Tracking";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
  privacyPolicyConfirmation: z.boolean().refine((val) => val === true, {
    message: "Terms and Conditions and Privacy Policy confirmation is required",
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactUsForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clientInfo = useGetClientInfo();
  const event_name = "The Morrell Firm Form Submission";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setError(null);

    try {
      const { token } = await Tracking.getRecaptchaToken();

      const result = await submitContactForm(
        data,
        token,
        clientInfo,
        event_name
      );

      if (!result.success) {
        setError(
          result.error ?? "Something went wrong. Please try again or call us."
        );
        return;
      }

      Tracking.submitConversionTracking(
        event_name,
        clientInfo.eventId
      );
      setIsSubmitted(true);
    } catch (error) {
      console.error("FORM_SUBMISSION_FAILED");
      setError("Something went wrong. Please try again or call us.");
    }
  };

  return (
    <div
      id="contact"
      className="w-full h-full px-2 md:px-4 lg:px-8 my-6 lg:mt-0 scroll-mt-24 md:scroll-mt-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left Section */}
        <div className="w-full">
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 max-w-[480px] mx-auto lg:mx-0">
            {/* Title */}
            <div
              className={`text-white text-4xl md:text-5xl lg:text-6xl not-italic font-medium leading-[104%] font-friz text-center lg:text-left`}
            >
              Get Your Free <br />
              Consultation
            </div>

            {/* Separator */}
            <div className="h-[2px] lg:max-w-[140px] bg-white lg:mx-0" />

            {/* Subtitle */}
            <div className="text-[#E9E9E9] text-base md:text-lg not-italic font-normal leading-[160%] font-times text-center lg:text-left">
              Take the first step towards resolving your legal matters with our
              experienced team. We're here to provide expert guidance and
              dedicated support for your case.
              <br />
              <br />
              Our commitment is to offer personalized legal solutions while
              ensuring you understand every aspect of your case. Schedule your
              free consultation today, and let us help you navigate your legal
              journey with confidence.
            </div>

            {/* Phone Button */}
            <Link
              href="tel:+18336677355"
              className="flex justify-center items-center gap-2.5 border px-6 md:px-9 py-2.5 border-solid border-white bg-[rgba(7,26,68,1)] w-fit font-friz mx-auto lg:mx-0
                transition-all duration-300 ease-in-out
                hover:bg-white hover:border-[rgba(7,26,68,1)] group
                active:scale-95"
            >
              <span
                className="text-white text-sm not-italic font-semibold leading-[140%] tracking-[1.12px] mt-1
                group-hover:text-[rgba(7,26,68,1)]
                transition-colors duration-300 ease-in-out"
              >
                (833) 667-7355
              </span>
            </Link>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full mt-8 lg:mt-0">
          {isSubmitted ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-center px-4">
              <Image
                src="/images/default-logo.svg"
                alt="Logo"
                width={300}
                height={80}
                className="mb-8 w-[150px] md:w-[300px] h-auto"
              />
              <h2 className="text-white text-2xl md:text-3xl font-friz mb-4 mt-4">
                Thanks For Your Submission
              </h2>
              <p className="text-[#E9E9E9] text-base md:text-lg font-times">
                Someone from our team will be in touch shortly
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="w-full h-full flex flex-col gap-8 md:gap-[52px]"
            >
              {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded">
                  {error}
                </div>
              )}

              <div className="flex flex-col md:flex-row gap-8 md:gap-10 w-full">
                {/* First Name */}
                <div className="w-full flex flex-col">
                  <label className="text-white text-[15px] not-italic font-bold leading-4 uppercase font-times">
                    FIRST NAME:
                  </label>
                  <input
                    {...register("firstName")}
                    className="bg-transparent border-b border-white text-white outline-none px-0 py-2 focus:border-b-2 transition-all font-times"
                    type="text"
                  />
                  {errors.firstName && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.firstName.message}
                    </span>
                  )}
                </div>

                {/* Last Name */}
                <div className="w-full flex flex-col">
                  <label className="text-white text-[15px] not-italic font-bold leading-4 uppercase font-times">
                    LAST NAME:
                  </label>
                  <input
                    {...register("lastName")}
                    className="bg-transparent border-b border-white text-white outline-none px-0 py-2 focus:border-b-2 transition-all font-times"
                    type="text"
                  />
                  {errors.lastName && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.lastName.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8 md:gap-10 w-full">
                {/* Phone */}
                <div className="w-full flex flex-col">
                  <label className="text-white text-[15px] not-italic font-bold leading-4 uppercase font-times">
                    Phone:
                  </label>
                  <input
                    {...register("phone")}
                    className="bg-transparent border-b border-white text-white outline-none px-0 py-2 focus:border-b-2 transition-all font-times"
                    type="tel"
                  />
                  {errors.phone && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.phone.message}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="w-full flex flex-col">
                  <label className="text-white text-[15px] not-italic font-bold leading-4 uppercase font-times">
                    Email:
                  </label>
                  <input
                    {...register("email")}
                    className="bg-transparent border-b border-white text-white outline-none px-0 py-2 focus:border-b-2 transition-all font-times"
                    type="email"
                  />
                  {errors.email && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="w-full flex flex-col flex-grow">
                <label className="text-white text-[15px] not-italic font-bold leading-4 uppercase font-times">
                Briefly describe what happened:
                </label>
                <textarea
                  {...register("message")}
                  className="bg-transparent border-b border-white text-white outline-none px-0 py-2 focus:border-b-2 transition-all font-times min-h-[120px] md:min-h-[152px]"
                />
                {errors.message && (
                  <span className="text-red-500 text-sm mt-1">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* Message Consent Checkbox */}
              <div className="flex items-start gap-3 -mt-4">
                <input
                  type="checkbox"
                  defaultChecked={true}
                  className="mt-1.5 h-4 w-4 accent-white cursor-pointer"
                />
                <span className="text-[#E9E9E9] text-sm font-times leading-[140%]">
                  By providing your phone number, you agree to receive text
                  messages from The Morrell Law Firm. Message and data rates may
                  apply. Message frequency varies.
                </span>
              </div>

              {/* Terms and Conditions and Privacy Policy Confirmation Checkbox */}
              <div className="flex items-start gap-3">
                <input
                  {...register("privacyPolicyConfirmation")}
                  type="checkbox"
                  className="mt-1.5 h-4 w-4 accent-white cursor-pointer"
                />
                <span className="text-[#E9E9E9] text-sm font-times leading-[140%]">
                  I confirm that a link to my{" "}
                  <Link 
                    href="/privacy-policy" 
                    className="text-white underline hover:text-gray-300 transition-colors"
                    target="_blank"
                  >
                    Terms and Conditions & Privacy Policy
                  </Link>{" "}
                  is visible on the website provided in this form; is updated to describe my use cases for text messaging; and explicity states what information, if any, is shared with third partires and for what purposes.
                </span>
              </div>
              {errors.privacyPolicyConfirmation && (
                <span className="text-red-500 text-sm ml-7 -mt-8 md:-mt-10">
                  {errors.privacyPolicyConfirmation.message}
                </span>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 md:mt-auto flex justify-center items-center gap-2.5 border px-6 md:px-9 py-2.5 border-solid border-white bg-[rgba(7,26,68,1)] w-full lg:w-fit font-friz mx-auto lg:mx-0
                  transition-all duration-300 ease-in-out
                  hover:bg-white hover:border-[rgba(7,26,68,1)] group
                  active:scale-95
                  disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span
                  className="text-white text-sm not-italic font-semibold leading-[140%] tracking-[1.12px] mt-1
                  group-hover:text-[rgba(7,26,68,1)]
                  transition-colors duration-300 ease-in-out"
                >
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT"}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
