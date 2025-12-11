import { Dialog, Transition } from "@headlessui/react";
import { X } from "lucide-react";
import { Fragment, type FC } from "react";

interface YoutubeModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string; // YouTube video ID
}

export const YoutubeModal: FC<YoutubeModalProps> = ({ isOpen, onClose, videoId }) => {
  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog onClose={onClose} className="relative z-50">
        {/* Фон */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/70" />
        </Transition.Child>

        {/* Модалка */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="relative w-full max-w-3xl rounded-2xl bg-black shadow-lg">
              {/* Кнопка закрытия */}
              <button
                onClick={onClose}
                className="absolute right-3 top-3 text-white hover:text-gray-300"
              >
                <X size={28} />
              </button>

              {/* YouTube iframe */}
              <div className="aspect-video w-full">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-2xl"
                />
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};
