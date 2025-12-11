import { Image } from "@/shared/ui/Image";
import { Dialog, Transition } from "@headlessui/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Fragment, type FC, useState } from "react";

interface MoviePostersModalProps {
  isOpen: boolean;
  onClose: () => void;
  posters: { file_path: string; aspect_ratio?: number }[];
}

export const MoviePostersModal: FC<MoviePostersModalProps> = ({
  isOpen,
  onClose,
  posters,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!posters?.length) return null;

  const prevPoster = () => setCurrentIndex((i) => (i === 0 ? posters.length - 1 : i - 1));
  const nextPoster = () => setCurrentIndex((i) => (i === posters.length - 1 ? 0 : i + 1));

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" aria-hidden="true" />
        </Transition.Child>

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
            <Dialog.Panel className="relative bg-white rounded-2xl shadow-lg max-w-4xl w-full p-4 sm:p-6">
              {/* Закрыть */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 p-2 rounded-full bg-gray-100 hover:bg-gray-200"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>

              {/* Постеры */}
              <div className="relative flex items-center justify-center">
                {posters.length > 1 && (
                  <button
                    onClick={prevPoster}
                    className="absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-gray-100 rounded-full hover:bg-gray-200 z-10"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                  </button>
                )}

                <Image
                  alt={`Movie poster ${currentIndex + 1}`}
                  path={posters[currentIndex].file_path}
                  aspectRatio={posters[currentIndex].aspect_ratio || 2 / 3}
                  className="max-h-[80vh] max-w-full object-contain mx-auto rounded-xl"
                />

                {posters.length > 1 && (
                  <button
                    onClick={nextPoster}
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-gray-100 rounded-full hover:bg-gray-200 z-10"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                  </button>
                )}
              </div>

              {/* Индикаторы */}
              {posters.length > 1 && (
                <div className="flex justify-center mt-4 space-x-2">
                  {posters.map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-2 h-2 rounded-full ${
                        idx === currentIndex ? "bg-gray-800" : "bg-gray-300"
                      } transition`}
                    />
                  ))}
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};
