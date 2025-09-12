'use client'

import { useState, useEffect, Suspense } from 'react';
import { Captura } from "../Captura";
import { Search } from '../Search';

interface Camera {
  name: string;
  full_name: string;
}

interface Rover {
  name: string;
}

interface CapturaProps {
  id: string;
  camera: Camera;
  img_src: string;
  earth_date: string;
  rover: Rover;
}

interface Response {
  photos: CapturaProps[];
}

// Resource pattern for Suspense
function createResource(promise: Promise<any>) {
  let status = 'pending';
  let result: any;
  let suspender = promise.then(
    (r) => {
      status = 'success';
      result = r;
    },
    (e) => {
      status = 'error';
      result = e;
    }
  );
  return {
    read() {
      if (status === 'pending') throw suspender;
      if (status === 'error') throw result;
      return result;
    }
  };
}

export function Capturas() {
  const rovers = ['curiosity', 'opportunity', 'spirit', 'perseverance'];
  const [page, setPage] = useState(1);
  const [rover, setRover] = useState('curiosity');
  const [camera, setCamera] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [resource, setResource] = useState<any>(null);

  // Função para formatar a data de yyyy-MM-dd para dd-MM-yyyy
  const formatDisplayDate = (date: string) => {
    if (!date) return "";
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year}`;
  };

  // Função para formatar a data de yyyy-MM-dd para yyyy-M-d (removendo zeros à esquerda)
  const formatDateForApi = (date: string) => {
    if (!date) return "";
    const [year, month, day] = date.split("-");
    return `${year}-${parseInt(month, 10)}-${parseInt(day, 10)}`;
  };

  // Função para construir a URL da API dinamicamente
  const buildApiUrl = () => {
    const apiKey = "unHw204JQh0ftUKtxAlbyUjECTihxz60hxZK9vTe";
    let baseUrl = `https://api.nasa.gov/mars-photos/api/v1/rovers/${rover}/photos?api_key=${apiKey}`;

    if (selectedDate) {
      baseUrl += `&earth_date=${formatDateForApi(selectedDate)}`;
    } else {
      baseUrl += `&sol=1000&page=${page}`;
    }

    if (camera) {
      baseUrl += `&camera=${camera}`;
    }

    return baseUrl;
  };

  // Consumindo API
  const fetchData = () => {
    return fetch(buildApiUrl()).then((response) => response.json());
  };

  // useEffect que reage a mudanças em page, camera, selectedDate e rover
  useEffect(() => {
    setResource(createResource(fetchData()));
  }, [page, camera, selectedDate, rover]);

  const NextPage = () => {
    setPage((prevPage) => prevPage + 1);
  };

  const LastPage = () => {
    if (page > 1) {
      setPage((prevPage) => prevPage - 1);
    } else {
      alert("Você está na primeira página!");
    }
  };

  const applySearch = () => {
    const lower = searchValue.toLowerCase();
    if (rovers.includes(lower)) {
      setRover(lower);
      setCamera('');
    } else if (searchValue) {
      setCamera(searchValue.toUpperCase());
    }
    setSearchValue('');
    setPage(1);
  };

  // Component to read the resource and render photos or no-image message
  const Photos = () => {
    const data: Response = resource.read();
    return (
      <div id="capturas" className="my-7">
        {data.photos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {data.photos.map((photo: CapturaProps) => (
              <Captura
                key={photo.id}
                camera={photo.camera.name}
                camera_full_name={photo.camera.full_name}
                img_src={photo.img_src}
                earth_date={formatDisplayDate(photo.earth_date)}
                rover={photo.rover.name}
              />
            ))}
          </div>
        ) : (
          <div className="text-center text-white text-xl">Nenhuma captura encontrada.</div>
        )}
      </div>
    );
  };

  return (
    <section id="section-capturas">
      <div>
        
        <Search
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          camera={camera}
          setCamera={setCamera}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          onApplySearch={applySearch}
          currentRover={rover}
        />
        {!selectedDate && (
          <div className="flex justify-center gap-4 mt-4">
            <button
              onClick={LastPage}
              className="p-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-blue-700/50"
            >
              Anterior
            </button>
            <button
              onClick={NextPage}
              className="p-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-blue-700/50"
            >
              Próximo
            </button>
          </div>
        )}
      </div>

      <Suspense fallback={<div className="text-center text-white text-xl mt-8">Carregando capturas de Marte ...</div>}>
        {resource && <Photos />}
      </Suspense>
    </section>
  );
}