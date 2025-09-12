import { useState } from "react";

interface SearchProps {
  searchValue: string;
  setSearchValue: (value: string) => void;
  camera: string;
  setCamera: (camera: string) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  onApplySearch: () => void;
  currentRover: string; // New prop to receive the current rover
}

const cameraInfo: { [key: string]: string } = {
  'FHAZ': 'Front Hazard Avoidance Camera',
  'RHAZ': 'Rear Hazard Avoidance Camera',
  'MAST': 'Mast Camera',
  'CHEMCAM': 'Chemistry and Camera Complex',
  'MAHLI': 'Mars Hand Lens Imager',
  'MARDI': 'Mars Descent Imager',
  'NAVCAM': 'Navigation Camera',
  'PANCAM': 'Panoramic Camera',
  'MINITES': 'Miniature Thermal Emission Spectrometer (Mini-TES)',
  'EDL_RUCAM': 'Rover Up-Look Camera',
  'EDL_DDCAM': 'Descent Stage Down-Look Camera',
  'EDL_PUCAM1': 'Parachute Up-Look Camera 1',
  'EDL_PUCAM2': 'Parachute Up-Look Camera 2',
  'NAVCAM_LEFT': 'Navigation Camera - Left',
  'NAVCAM_RIGHT': 'Navigation Camera - Right',
  'MCZ_RIGHT': 'Mastcam-Z Right',
  'MCZ_LEFT': 'Mastcam-Z Left',
  'FRONT_HAZCAM_LEFT_A': 'Front Left Hazard Avoidance Camera - A',
  'FRONT_HAZCAM_RIGHT_A': 'Front Right Hazard Avoidance Camera - A',
  'REAR_HAZCAM_LEFT': 'Rear Left Hazard Avoidance Camera',
  'REAR_HAZCAM_RIGHT': 'Rear Right Hazard Avoidance Camera',
  'SKYCAM': 'MEDA Skycam',
  'SHERLOC_WATSON': 'SHERLOC WATSON Camera',
};

export function Search(props: SearchProps) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      props.onApplySearch();
    }
  }

  const handleCameraChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    props.setCamera(e.target.value);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    props.setSelectedDate(e.target.value);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gradient-to-r from-gray-950 via-black to-gray-950 rounded-xl shadow-2xl shadow-black/50">
      <div className="flex flex-col lg:flex-row items-start gap-4 mb-6">
        <div className="w-full lg:w-3/6">
          <label className="block text-gray-100 text-sm font-bold mb-2">
            Pesquise por câmera ou rover:
          </label>
          <input
            type="text"
            placeholder="Digite pelo nome do rover ou câmera"
            value={props.searchValue}
            onChange={(e) => props.setSearchValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full p-4 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 text-gray-100 placeholder-gray-400 transition-all duration-300 hover:border-gray-700"
          />
          {props.currentRover && (
            <p className="text-gray-400 text-sm mt-2">
              Pesquisando pelo rover: {props.currentRover.charAt(0).toUpperCase() + props.currentRover.slice(1)}
            </p>
          )}
        </div>
        <div className="w-full lg:w-1/6 flex flex-col">
          <label className="block text-gray-100 text-sm font-bold mb-2 invisible">
            Placeholder
          </label>
          <button
            onClick={props.onApplySearch}
            className="w-full p-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-blue-700/50"
          >
            Pesquisar
          </button>
        </div>
        <div className="w-full lg:w-2/6">
          <label className="block text-gray-100 text-sm font-bold mb-2">
            Selecione uma câmera:
          </label>
          <select
            value={props.camera}
            onChange={handleCameraChange}
            className="w-full p-4 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 text-gray-100 transition-all duration-300 hover:border-gray-700"
          >
            <option value="">Todas as câmeras</option>
            {Object.entries(cameraInfo).map(([abbr, fullName]) => (
              <option key={abbr} value={abbr}>
                {fullName}
              </option>
            ))}
          </select>
        </div>
        <div className="w-full lg:w-2/6">
          <label className="block text-gray-100 text-sm font-bold mb-2">
            Selecione uma data:
          </label>
          <input
            type="date"
            value={props.selectedDate}
            onChange={handleDateChange}
            className="w-full p-4 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 text-gray-100 transition-all duration-300 hover:border-gray-700"
          />
        </div>
      </div>
    </div>
  );
}