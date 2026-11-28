"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { useState } from "react";
import { submitContactForm } from "@/app/actions/forms";
import { useGetClientInfo } from "../../hooks/useGetClientInfo";
import { Tracking } from "../Tracking";
import { FiLoader } from "react-icons/fi";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
});

type FormData = z.infer<typeof formSchema>;

interface MVWFormProps {
  variant?: "default" | "popup";
}

const MESSAGE_LABELS = {
  default: "Briefly describe what happened:",
  popup:
    "Describe the wreck, who was at fault, and all of your injuries:",
} as const;

export default function MVWForm({ variant = "default" }: MVWFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const messageLabel = MESSAGE_LABELS[variant];
  const [error, setError] = useState<string | null>(null);
  const clientInfo = useGetClientInfo();
  const event_name = "The Morrell Firm Form Submission";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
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
      reset();
    } catch (error) {
      console.error("FORM_SUBMISSION_FAILED");
      setError("Something went wrong. Please try again or call us.");
    }
  };

  return (
    <div
      className={
        variant === "popup"
          ? "w-full h-full"
          : "w-full h-full px-2 md:px-4 lg:px-8 my-6 lg:mt-0"
      }
    >
      <div className="w-full mt-8 lg:mt-0 border px-2 pt-2 pb-4 border-white/20">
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
            className="w-full h-full flex flex-col gap-8"
          >
            <div
              id={variant === "default" ? "form" : undefined}
              className="flex flex-col min-w-0 bg-[#061333] px-2 md:px-5 pt-3 pb-5 border-b border-white text-center gap-2 sm:gap-0"
            >
              <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-friz mt-4 leading-tight text-balance">
                Get Your Free Consultation
              </h3>
              <p className="text-[#E9E9E9] text-[12px] sm:text-base font-times leading-snug capitalize">
                Submit the form & an Experienced Lawyer will call you shortly
              </p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded">
                {error}
              </div>
            )}

            <div className="w-full h-full flex flex-col gap-8 md:gap-4 px-2 lg:px-4">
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

              {/* Description */}
              <div className="w-full flex flex-col flex-grow">
                <label className="text-white text-[15px] not-italic font-bold leading-4 uppercase font-times">
                  {messageLabel}
                </label>
                <textarea
                  {...register("message")}
                  className="bg-transparent border-b border-white text-white outline-none px-0 py-2 focus:border-b-2 transition-all font-times min-h-[80px]"
                />
                {errors.message && (
                  <span className="text-red-500 text-sm mt-1">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* Message Consent Checkbox */}
              <div className="flex items-start gap-3">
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-fit cursor-pointer bg-[#0B1838] py-2 px-3 border border-white text-sm lg:text-md flex justify-center items-center lg:mr-6 gap-2 ${
                  isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                <span className="text-white text-sm not-italic leading-[140%] tracking-[1.12px] flex items-center gap-2">
                  {isSubmitting && <FiLoader className="animate-spin" />}
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT"}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
