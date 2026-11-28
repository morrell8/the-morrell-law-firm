export default function CompensationYouMayBeEntitled() {
  return (
    <div className="max-w-[1000px] mx-auto flex flex-col gap-4 px-4 xl:px-0 my-16">
      <div className="flex flex-col gap-2">
        <h3 className="text-[clamp(0.6rem,5vw,3rem)] md:text-3xl text-white whitespace-nowrap">
          Compensation You May Be Entitled To
        </h3>
        <p className="text-lg text-white/80 font-times">
          If you were injured in a motor vehicle Wreck, you may be eligible for
          compensation, including:
        </p>
        <ul className="mt-4 space-y-2 text-lg text-white/80 font-times">
          <li>• Medical expenses (current and future treatments)</li>
          <li>• Lost wages and reduced earning capacity</li>
          <li>• Pain and suffering</li>
          <li>• Emotional distress</li>
          <li>• Property damage</li>
          <li>• Punitive damages (in cases of gross negligence)</li>
        </ul>
      </div>
      <a
        href="/motor-vehicle-wreck#form"
        className="mt-4 w-fit cursor-pointer bg-[#0B1838] py-2 px-3 border border-white text-sm lg:text-md flex justify-center items-center lg:mr-6 gap-2"
      >
        <h4 className="uppercase font-times tracking-wider">
          have a free consultation
        </h4>
      </a>
    </div>
  );
}
