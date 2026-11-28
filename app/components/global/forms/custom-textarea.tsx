interface CustomTextareaProps {
  name?: string;
  label?: string;
  placeholder?: string;
  isRequired?: boolean;
}

const CustomTextarea: React.FC<CustomTextareaProps> = ({
  name,
  label,
  placeholder,
  isRequired = true,
}) => {
  return (
    <div className="w-full h-fit">
      <div className="w-full flex flex-col items-start gap-2 relative">
        {label && (
          <label className="text-base flex items-center justify-start gap-1 text-[#c4c4c4]">
            {label} {isRequired && <span className="text-[#EE0505]">*</span>}
          </label>
        )}

        <textarea
          className="w-full min-h-28 px-4 py-2.5 text-sm border-b rounded-sm bg-[#31313100] text-[#66666600] placeholder:text-[#B9B9B900] border-[#D9D9D9]"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
};

export default CustomTextarea;
