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
    <div className="max-w-5xl mx-auto p-6 bg-gradient-to-r from-gray-950 via-black to-gray-950 rounded-xl shadow-2xl shadow-black/50">
      <div className="flex flex-col lg:flex-row items-start gap-4 mb-6">
        <div className="w-full lg:w-3/6">
          <label className="block text-gray-100 text-sm font-bold mb-2">
            Pesquise por câmera:
          </label>
          <input
            type="text"
            placeholder="Pesquise fotos por nome das câmeras"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full p-4 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 text-gray-100 placeholder-gray-400 transition-all duration-300 hover:border-gray-700"
          />
        </div>
        <div className="w-full lg:w-1/6 flex flex-col">
          <label className="block text-gray-100 text-sm font-bold mb-2 invisible">
            Placeholder
          </label>
          <button
            onClick={handleClick}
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
            value={selectedCamera}
            onChange={handleCameraChange}
            className="w-full p-4 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 text-gray-100 transition-all duration-300 hover:border-gray-700"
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
          <label className="block text-gray-100 text-sm font-bold mb-2">
            Selecione uma data:
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="w-full p-4 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 text-gray-100 transition-all duration-300 hover:border-gray-700"
          />
        </div>
      </div>
    </div>
  );
}