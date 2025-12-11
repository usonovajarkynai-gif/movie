import { useState, type FC } from "react";
import { MediaVideos } from "./MediaVideos";

interface MediaListProps {
  id: number;
}

export const MediaList: FC<MediaListProps> = ({ id }) => {
  const [isActive, setIsActive] = useState(0);
  const mediaImages = [
    {
      id: 1,
      ui: <MediaVideos id={id} />,
      title: " Видеоролики",
      quantity: 0,
    },
    {
      id: 2,
      ui: "",
      title: "  Задники ",
      quantity: 0,
    },
    {
      id: 3,
      ui: "",
      title: "  Постеры",
      quantity: 0,
    },
  ];

  return (
    <section className="container-custom py-10 border-b border-gray-500">
      <div className="flex gap-7">
        <h2 className="text-xl font-bold">Медиа</h2>
        <div className="flex gap-4">
          {mediaImages.map((el, i) => (
            <button
              key={el.id}
              onClick={() => setIsActive(i)}
              className="cursor-pointer hover:text-gray-500 text-lg font-bold"
              style={{ textDecoration: i === isActive ? "underline" : "none" }}
            >
              <span>{el.title}</span> <span>{el.quantity}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6">{mediaImages[isActive]?.ui}</div>
    </section>
  );
};
