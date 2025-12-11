import { ShieldCloseIcon } from "lucide-react";
import { createPortal } from "react-dom";

const TrailerModal = ({ closeModal }: { closeModal: () => void }) => {
  return createPortal(
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-black xs::max-w-[1200px] w-5/6 max-h-[800px] xs:w-full h-5/6 rounded-lg flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-white text-2xl p-4 font-bold">Official Trailer</h2>
          <button className="text-white text-2xl p-4 font-bold" onClick={closeModal}>
            <ShieldCloseIcon />
          </button>
        </div>

        <iframe
          className="w-full flex-1 h-auto"
          width="560"
          height="315"
          src="https://www.youtube.com/embed/UC2vnwCY4T4?si=FmS89ENVB_PkcW1M"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        ></iframe>
      </div>
    </div>,
    document.body
  );
};

export default TrailerModal;
