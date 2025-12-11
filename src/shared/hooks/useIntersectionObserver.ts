import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react"; // Явно импортируем как тип

export const useIntersectionObserver = (
  callback: () => void,
  deps: any[] = [],
  options: IntersectionObserverInit = {}
): RefObject<HTMLDivElement> => {
    const targetRef = useRef<HTMLDivElement>(null);
  
  // 🛡️ Мемоизируем callback, чтобы избежать лишних пересозданий observer
  const stableCallback = useCallback(callback, deps);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            stableCallback();
          }
        });
      },
      {
        threshold: 0.7,
        rootMargin: '100px',
        ...options
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [stableCallback]);

  return targetRef as RefObject<HTMLDivElement>;
};



