"use client";
import { FaChevronDown } from "react-icons/fa6";

interface CustomSelectProps {
  label?: string;
  isRequired?: boolean;
  name: string;
  options: { label: string; value: string }[];
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  name,
  isRequired = true,
  options,
}) => {
  return (
    <div className="w-full h-fit">
      <div className="w-full flex flex-col items-start gap-2 relative">
        <label className="text-base flex items-center justify-start gap-1 text-[#666666]">
          {label && (
            <label className="text-base flex items-center justify-start gap-1 text-[#c4c4c4]">
              {label} {isRequired && <span className="text-[#EE0505]">*</span>}
            </label>
          )}
        </label>

        <div className="relative w-full">
          <select className="block w-full px-4 py-2.5 text-sm border-b rounded-sm bg-[#31313100] text-[#66666600] placeholder:text-[#B9B9B900] appearance-none focus:outline-none border-[#D9D9D9]">
            <option>test</option>
          </select>
          <FaChevronDown className="w-3 h-3 absolute right-2.5 top-[calc(50%_-_6px)] text-[#666666]" />
        </div>
      </div>
    </div>
  );
};

export default CustomSelect;
