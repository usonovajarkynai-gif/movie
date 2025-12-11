import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { Image } from "@/shared/ui/Image";
import type { CrewMember } from "../model/types";



type MovieCreditsProps = {
  crew: CrewMember[];
};

export const MovieCrew = ({ crew }: MovieCreditsProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const topCrew = crew.slice(0, 6);

  const allPeople = [...crew.map((p) => ({ ...p, role: p.job }))];

  const imageBase = "https://image.tmdb.org/t/p/w185";

  return (
    <div className="mt-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {topCrew.map((person,i) => (
          <div key={i} className="">
            <p className="mt-1 text-sm font-medium text-white">{person.name}</p>
            {person.job && (
              <p className="text-xs text-gray-400">{person.job}</p>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => setIsOpen(true)}
        className="mt-4 px-4 py-2 bg-[#031d33] hover:bg-gray-600 text-white cursor-pointer rounded-lg text-sm"
      >
        Показать всех
      </button>

      {/* Modal */}
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-y-auto p-6 shadow-lg">
            <Dialog.Title className="text-xl font-semibold mb-4 text-white">
              Весь состав
            </Dialog.Title>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {allPeople.map((person) => (
                <div key={person.id} className="text-center">
                  <Image
                    path={
                      person.profile_path
                        ? `${imageBase}${person.profile_path}`
                        : "/no-profile.png"
                    }
                    alt={person.name}
                    className="w-full h-32 object-cover rounded-lg shadow-md"
                  />
                  <p className="mt-1 text-sm font-medium text-black">{person.name}</p>
                  {person.role && (
                    <p className="text-xs text-gray-400">{person.role}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-red-600 cursor-pointer hover:bg-red-500 rounded-lg text-sm"
              >
                Закрыть
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};
