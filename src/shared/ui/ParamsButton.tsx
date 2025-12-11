
interface ParamsButtonProps {
    btns: { label: string; value: string }[];
    value: string;
    setValue: (value: string) => void;
    classNameSpan?: string;
    classNameButton?: string;
}

const ParamsButton = ({ btns, value, setValue, classNameSpan, classNameButton }: ParamsButtonProps) => {
    return (
        <div className="flex rounded-full border-2 overflow-hidden border-[#032541]">
          {btns.map((btn) => (
            <button
              key={btn.value}
              className={`px-6 cursor-pointer py-2 ${classNameButton} ${
                btn.value === value ? "bg-[#032541] rounded-full" : "bg-white"
              }`}
              onClick={() => setValue(btn.value)}
            >
              <span
                className={`text-lg ${classNameSpan} ${
                  btn.value === value
                    ? "font-bold bg-gradient-to-r from-[#c0fecf] to-[#1ed5a9] bg-clip-text text-transparent"
                    : "text-black"
                }`}
              >
                {btn.label}
              </span>
            </button>
          ))}
        </div>
    );
};

export default ParamsButton;