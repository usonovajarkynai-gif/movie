import { useState, type FC } from "react";
import { useGetMediaVideosQuery } from "../api/api";
import { YoutubeModal } from "@/shared/ui/YoutubeModal";

interface MediaVideosProps {
  id: number;
}

export const MediaVideos: FC<MediaVideosProps> = ({ id }) => {
  const { data, isLoading, isError } = useGetMediaVideosQuery({
    pathParams: { movie_id: id },
    queryParams: { language: "en-US" },
  });

  const [isOpen, setIsOpen] = useState(false);
  const [activeKey, setActiveKey] = useState("");

  if (!data || isError) return null;
  if (isLoading) return null;

  return (
    <>
      <ul className="flex overflow-x-auto rounded-lg">
        {data.results.map((video) => (
          <li
            key={video.id}
            onClick={() => {
              setActiveKey(video.key);
              setIsOpen(true);
            }}
            className="w-[533px] h-[300px] flex-shrink-0 cursor-pointer  overflow-hidden shadow"
          >
            <img
              className="w-full h-full object-cover"
              src={`https://img.youtube.com/vi/${video.key}/hqdefault.jpg`}
              alt={video.name}
            />
          </li>
        ))}
      </ul>

      <YoutubeModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        videoId={activeKey}
      />
    </>
  );
};
