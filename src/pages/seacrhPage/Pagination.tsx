import type { FC } from "react";

interface IPaginationProps {
  pages: number;
  page: number;
  setPage: (page: number) => void;
  maxVisible?: number;
}

export const Pagination: FC<IPaginationProps> = ({
  page,
  pages,
  setPage,
  maxVisible = 2,
}) => {
  if (pages <= 1) return null;

  const scrollToTop = () => {
    window.scrollTo({
      top: -100,
      behavior: "smooth", // плавная прокрутка
    });
  };

  const createPageNumbers = () => {
    const pageNumbers: (number | string)[] = [];

    const start = Math.max(2, page - maxVisible);
    const end = Math.min(pages - 1, page + maxVisible);

    pageNumbers.push(1);

    if (start > 2) pageNumbers.push("...");

    for (let i = start; i <= end; i++) {
      pageNumbers.push(i);
    }

    if (end < pages - 1) pageNumbers.push("...");

    if (pages > 1 && pages !== 1) pageNumbers.push(pages);

    return pageNumbers;
  };

  const pageList = createPageNumbers();

  return (
    <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
      <button
        onClick={() => {
          setPage(page - 1);
          scrollToTop();
        }}
        disabled={page === 1}
      >
        ←
      </button>

      {pageList.map((item, idx) =>
        item === "..." ? (
          <span key={`dots-${idx}`}>...</span>
        ) : (
          <button
            key={`page-${item}`}
            onClick={() => {
              setPage(Number(item));
              scrollToTop();
            }}
            style={{
              padding: "6px 12px",
              borderRadius: "4px",
              border: item === page ? "2px solid #007bff" : "1px solid #ccc",
              backgroundColor: item === page ? "#007bff" : "#fff",
              color: item === page ? "#fff" : "#000",
              cursor: "pointer",
            }}
          >
            {item}
          </button>
        )
      )}

      <button
        onClick={() => {
          setPage(page + 1);
          scrollToTop();
        }}
        disabled={page === pages}
      >
        →
      </button>
    </div>
  );
};
