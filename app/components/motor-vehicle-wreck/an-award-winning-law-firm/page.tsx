import MVWForm from "@/app/components/global/MVWForm";

export default function AnAwardWinningLawFirm() {
  return (
    <div className="max-w-[100%] lg:max-w-[90%] mx-auto flex flex-col lg:flex-row justify-between items-start pt-10 md:pt-0 gap-4 px-4 xl:px-0 mt-10 mb-6">
      <div className="flex flex-col gap-4 lg:w-[60%]">
        <div className="flex flex-col gap-4 lg:mt-4">
          <h3 className="text-[clamp(0.6rem,6vw,3rem)] md:text-3xl text-white capitalize mb-4">An award winning law firm.</h3>
          <p className="text-lg md:text-2xl text-white font-times leading-[1.7] italic">
            "I seek truth. Inside the courtroom, I collaborate with opposing
            counsel to advocate zealously for it. Outside the courtroom, I
            synthesize case law, analyze statutes, and creatively write for it.
            And with each and every moment, I dedicate my life to it. That's why
            I do what I do. My law firm upholds the truth by protecting the
            promise of liberty and justice for all, especially for the poor, the
            injured, and&nbsp;the&nbsp;powerless."
          </p>
          <p className="text-lg md:text-xl text-white/80 font-times leading-[1.6]">
            Christopher Morrell is an experienced personal injury lawyer whose
            entire family since 1850 has lived in Southeast Texas. Born and
            raised here, I went off to college at Texas A&M and then to law
            school at what's now known as Texas A&M School of Law. I love our
            community, and I consider it an honor to be able to help people who
            are going through very&nbsp;tough&nbsp;times.
          </p>
          <p className="text-lg md:text-xl text-white/80 font-times leading-[1.6]">
            Throughout our journey, we have been recognized for our excellence
            and dedication to customer service. Chris started his career at the
            District Attorney's office and eventually left to follow his wife
            for her training treating children with cancer at MD Anderson in
            Houston, Texas. What I love most about my job is going to trial and
            getting true justice from the people. From my experience trying
            cases I've found that juries almost always do the right thing. I
            take pride in my work. I will always be straight with you and
            transparent about everything. When you hire me, I will give you my
            cell phone number and you can <span className="text-white">call/text/email me at&nbsp;any&nbsp;time.</span>
          </p>
        </div>
      </div>
      <div className="lg:w-[40%]">
        <MVWForm />
      </div>
    </div>
  );
}
