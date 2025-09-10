import { useState } from "react";

interface SearchProp {
  onSearch: ({ cameraValue, date }: { cameraValue: string; date: string }) => void;
}

export function Search({ onSearch }: SearchProp) {
  const [valor, setValor] = useState("");
  const [selectedCamera, setSelectedCamera] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearch({ cameraValue: valor, date: selectedDate });
    }
  }

  function handleClick() {
    onSearch({ cameraValue: valor, date: selectedDate });
  }

  const handleCameraChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const cameraValue = e.target.value;
    setSelectedCamera(cameraValue);
    onSearch({ cameraValue, date: selectedDate });
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value; // Native date input returns yyyy-MM-dd
    setSelectedDate(dateValue);
    onSearch({ cameraValue: selectedCamera, date: dateValue });
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-black rounded-xl shadow-2xl shadow-indigo-500/50">
      <div className="flex flex-col lg:flex-row items-center gap-4 mb-6">
        <div className="w-full lg:w-2/6">
          <input
            type="text"
            placeholder="Pesquise fotos por nome das câmeras"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full p-3 bg-gray-800/80 border border-indigo-400/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-100 placeholder-gray-400 transition-all duration-300 hover:border-purple-400"
          />
        </div>
        <div className="w-full lg:w-1/6">
          <button
            onClick={handleClick}
            className="w-full p-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-purple-500/50"
          >
            Pesquisar
          </button>
        </div>
        <div className="w-full lg:w-2/6">
          <label className="block text-gray-200 text-sm font-bold mb-2">
            Selecione uma câmera:
          </label>
          <select
            value={selectedCamera}
            onChange={handleCameraChange}
            className="w-full p-3 bg-gray-800/80 border border-indigo-400/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-100 transition-all duration-300 hover:border-purple-400"
          >
            <option value="">Todas as câmeras</option>
            <option value="FHAZ">Front Hazard Avoidance Camera</option>
            <option value="RHAZ">Rear Hazard Avoidance Camera</option>
            <option value="MAST">Mast Camera</option>
            <option value="CHEMCAM">Chemistry and Camera Complex</option>
            <option value="MAHLI">Mars Hand Lens Imager</option>
            <option value="MARDI">Mars Descent Imager</option>
            <option value="NAVCAM">Navigation Camera</option>
          </select>
        </div>
        <div className="w-full lg:w-2/6">
          <label className="block text-gray-200 text-sm font-bold mb-2">
            Selecione uma data:
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="w-full p-3 bg-gray-800/80 border border-indigo-400/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-100 transition-all duration-300 hover:border-purple-400"
          />
        </div>
      </div>
    </div>
  );
}