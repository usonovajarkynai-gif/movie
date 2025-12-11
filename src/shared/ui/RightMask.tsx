import React, { useEffect, useState } from "react";

interface RightMaskProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

const RightMask = ({ scrollRef }: RightMaskProps) => {
  const [showRightMask, setShowRightMask] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollEl = scrollRef.current;
      if (!scrollEl) return;

      // С учётом отступа scroll-pl-[40px] = 40px
      const isAtStart = scrollEl.scrollLeft <= 40;
      setShowRightMask(isAtStart);
    };

    const scrollEl = scrollRef.current;
    if (scrollEl) {
      scrollEl.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (scrollEl) {
        scrollEl.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);
  return (
    <div
      className={`absolute right-0 top-0 bottom-0 w-[60px] pointer-events-none transition-opacity duration-300 ${
        showRightMask ? "opacity-100" : "opacity-0"
      }`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255, 255, 255, 0) 0%, #ffffff 100%)",
        willChange: "opacity",
      }}
    ></div>
  );
};

export default RightMask;
