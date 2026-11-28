"use client";

import { useState } from "react";
import Image from "next/image";
import MVWForm from "@/app/components/global/MVWForm";

const AVATAR_SRC = "/images/morrell-assistant-3.png";

export default function FloatingContactWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[100] flex items-center gap-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        aria-label="Open contact form - How can we help?"
      >
        {/* Speech bubble */}
        <div className="rounded-2xl bg-[#363636] px-5 py-3 shadow-lg border border-white/10 mr-4 relative min-w-[180px] text-left">
          <p className="text-white font-friz font-bold text-base sm:text-lg">
            How can we help?
          </p>
          <p className="text-white/90 font-friz text-sm mt-0.5">
            Receive a call in minutes.
          </p>
        </div>
        {/* Circular avatar - add contact-widget-avatar.jpg to public/images for custom image */}
        <div className="relative w-32 h-32 sm:w-32 sm:h-32 rounded-full overflow-hidden shadow-lg flex-shrink-0 bg-[#0B1838]">
          {avatarError ? (
            <div className="absolute inset-0 flex items-center justify-center text-white text-xl font-friz">
              ?
            </div>
          ) : (
            <Image
              src={AVATAR_SRC}
              alt="Contact us"
              fill
              className="object-cover scale-125 translate-y-4 object-top"
              sizes="64px"
              unoptimized
              onError={() => setAvatarError(true)}
            />
          )}
          
        </div>
        <span
              className={(
                "absolute bottom-4 right-[6px] h-[14px] w-[14px] rounded-full bg-green-500 border-2 shrink-0 border-white"
              )}
              aria-hidden
            />
      </button>

      {/* Popup overlay and form - full screen on mobile, bottom right on desktop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[200] flex p-0 items-stretch justify-stretch bg-black/70 md:items-end md:justify-end md:p-4 md:pb-6 md:pr-6"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-form-title"
        >
          <div
            className="w-full h-full overflow-y-auto border-0 bg-[#000000] shadow-2xl md:max-w-lg md:max-h-[85vh] md:rounded-t-md md:border md:border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between px-4 py-2 border-b border-white/20 bg-[#000000] z-10"> 
            <div className="flex items-center gap-2">
              <Image
                src="/images/morrell-law-firm-icon.png"
                alt="The Morrell Firm"
                width={100}
                height={100}
                className="w-10 h-10"
              />
              <p className="text-white  text-[26px] font-bold">The Morrell Firm</p>
            </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white p-1 text-2xl leading-none"
                aria-label="Close form"
              >
                &times;
              </button>
            </div>
            <div className="lg:w-[100%]">
              <MVWForm variant="popup" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
