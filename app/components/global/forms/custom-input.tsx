"use client";

interface CustomInputProps {
  name: string;
  label?: string;
  placeholder?: string;
  isRequired?: boolean;
  mask?: string;
  showErrorMessage?: boolean;
}

const CustomInput: React.FC<CustomInputProps> = ({
  name,
  label,
  placeholder,
  isRequired = true,
  mask,
}) => {
  return (
    <div className="w-full h-fit">
      <div className="w-full flex flex-col items-start gap-2 relative">
        {label && (
          <label className="text-base flex items-center justify-start gap-1 text-[#c4c4c4]">
            {label} {isRequired && <span className="text-[#EE0505]">*</span>}
          </label>
        )}

        {/* <InputMask mask={mask} {...register(name)}>
          <input
            type="text"
            className="w-full px-4 py-2.5 text-sm border rounded-sm bg-white text-[#666666] placeholder:text-[#B9B9B9] border-[#D9D9D9]"
            placeholder={"test"}
          />
        </InputMask> */}

        <input
          type="text"
          className="w-full px-4 py-2.5 text-sm border-b rounded-sm bg-[#31313100] text-[#b4b4b4] placeholder:text-[#b9b9b900] border-[#D9D9D9]"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
};

export default CustomInput;
