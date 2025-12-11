import { useState, useEffect, useMemo } from "react";

interface TmdbImageProps {
  path: string | null;
  alt: string;
  type?: "poster" | "backdrop";
  sizes?: string; // HTML-атрибут sizes
  className?: string;
  aspectRatio?: number;
}

// Оптимальные размеры для разных плотностей экранов
const DENSITY_MAP = {
  "1x": ["w92", "w154", "w185", "w342", "w500", "w780"],
  "2x": ["w154", "w185", "w342", "w500", "w780", "original"],
  "3x": ["w185", "w342", "w500", "w780", "original", "original"],
};

export const Image = ({
  path,
  alt,
  type = "poster",
  sizes = "(max-width: 640px) 150px, (max-width: 1024px) 200px, 250px",
  className = "",
  aspectRatio = type === "poster" ? 2 / 3 : 16 / 9,
}: TmdbImageProps) => {
  const [density, setDensity] = useState<"1x" | "2x" | "3x">("1x");
  const [containerWidth, setContainerWidth] = useState(0);

  // Определяем плотность экрана
  useEffect(() => {
    const checkDensity = () => {
      const dpr = window.devicePixelRatio || 1;
      setDensity(dpr >= 2 ? "3x" : dpr >= 1.5 ? "2x" : "1x");
    };

    checkDensity();
    window.addEventListener("resize", checkDensity);
    return () => window.removeEventListener("resize", checkDensity);
  }, []);

  // Резиновые srcSet для адаптивности
  const srcSet = useMemo(() => {
    if (!path) return "";

    const sizes = DENSITY_MAP[density];
    return sizes
      .map((size) => {
        if (size === "original") {
          return `https://image.tmdb.org/t/p/original${path}`; // без "w"
        }
        const width = size.replace("w", ""); // например "w500" -> "500"
        return `https://image.tmdb.org/t/p/${size}${path} ${width}w`;
      })
      .join(", ");
  }, [path, density]);

  // Оптимальный размер для текущего контейнера
  const calculatedSize = useMemo(() => {
    if (!containerWidth) return "w500";

    const breakpoints = [
      { size: "w92", max: 100 },
      { size: "w154", max: 150 },
      { size: "w185", max: 200 },
      { size: "w342", max: 300 },
      { size: "w500", max: 500 },
      { size: "w780", max: 800 },
      { size: "original", max: Infinity },
    ];

    return breakpoints.find((b) => containerWidth <= b.max)?.size || "w500";
  }, [containerWidth]);

  // Resize Observer для контейнера
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    const element = document.querySelector(".tmdb-image-container");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`tmdb-image-container relative overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      {path ? (
        <img
          src={`https://image.tmdb.org/t/p/${calculatedSize}${path}`}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          decoding="async"
        />
      ) : (
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
          <span className="text-gray-500">No image</span>
        </div>
      )}
    </div>
  );
};
