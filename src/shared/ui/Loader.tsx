import React from "react";

const Loader: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={
      "flex justify-center items-center w-full h-full " + (className || "")
    }
  >
    <div className="loader"></div>
  </div>
);

export default Loader;
