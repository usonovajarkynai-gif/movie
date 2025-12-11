import React from "react";

interface RatingCircleProps {
  rating: number;
  type?: "small" | "big";
  size?: number;
  strokeWidth?: number;
}

const RatingCircle: React.FC<RatingCircleProps> = ({
  rating,
  type = "small",
  size = 34,
  strokeWidth = 2,
}) => {
  const clampedRating = rating ? rating.toFixed(1).replace(".", "") : "0";
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (Number(clampedRating) / 100) * circumference;

  const getColor = (value: number) => {
    if (value >= 80) return "text-green-500";
    if (value >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const borderColorClass = getColor(Number(clampedRating));

  return (
    <div
      className="relative p-1 bg-[#081c22] rounded-full inline-flex items-center justify-center"
      style={{ width: `${size + 8}px`, height: `${size + 8}px` }}
    >
      <svg className={`transform -rotate-90 w-full h-full`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          className="text-gray-200"
          strokeWidth={strokeWidth}
          fill="transparent"
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          className={`${borderColorClass} transition-all duration-600 ease-in-out`}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`absolute pr-1 right-[50%] top-[50%] translate-y-[-50%] translate-x-[50%] 
        }] text-center text-white font-bold`}
      >
        <span
          className={`relative text-[20px]`}
          style={{fontSize:  type === "big" ? "20px" : "12px"}}
        >
          {clampedRating == "00" ? "NR" : clampedRating}{" "}
          {clampedRating == "00" ? (
            ""
          ) : (
            <span className={`text-[6px] font-thin absolute top-0 -right-[5px`}>
              %
            </span>
          )}
        </span>
      </span>
    </div>
  );
};

export default RatingCircle;
