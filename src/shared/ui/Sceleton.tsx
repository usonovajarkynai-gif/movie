import React from "react";

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  width = "100%",
  height = 20,
  style,
  children,
}) => {
  return (
    <div
      className={`bg-gray-300 dark:bg-gray-700 rounded animate-pulse ${className}`}
      style={{ width: width, height: height, ...style }}
    >
      {children}
    </div>
  );
};

export default Skeleton;
