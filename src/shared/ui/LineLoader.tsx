import { useEffect, useState } from "react";

export const LineLoader = ({ isLoading }: { isLoading: boolean }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrame: number;
    let startTime: number;
    const duration = 800; // Длительность анимации в ms

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const newProgress = Math.min(elapsed / duration * 100, 100);
      
      setProgress(newProgress);

      if (elapsed < duration) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    if (isLoading) {
      setProgress(0);
      animationFrame = requestAnimationFrame(animate);
    } else {
      // Плавное исчезновение
      const timer = setTimeout(() => {
        setProgress(0);
      }, 300);
      return () => clearTimeout(timer);
    }

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isLoading]);

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 overflow-hidden z-50">
      <div
        className="h-full bg-[#01b4e4] transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};