'use client'

import { useState, useEffect } from 'react';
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

export function Capturas() {
  const [page, setPage] = useState(1);
  const [camera, setCamera] = useState("");
  const [date, setDate] = useState("");
  const [data, setData] = useState<Response>({ photos: [] });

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
    let baseUrl = `https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?api_key=${apiKey}`;

    if (date) {
      baseUrl += `&earth_date=${formatDateForApi(date)}`;
    } else {
      baseUrl += `&sol=1000&page=${page}`;
    }

    if (camera) {
      baseUrl += `&camera=${camera}`;
    }

    return baseUrl;
  };

  // Consumindo Api
  const fetchData = async () => {
    try {
      const response = await fetch(buildApiUrl());
      const result: Response = await response.json();
      setData(result);
      console.log(result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // useEffect que reage a mudanças em page, camera e date
  useEffect(() => {
    fetchData();
  }, [page, camera, date]);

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

  const receberFiltrar = ({ cameraValue, date }: { cameraValue: string; date: string }) => {
    setCamera(cameraValue);
    setDate(date);
    setPage(1);
  };

  return (
    <section id="section-capturas">
      <div>
        <Search onSearch={receberFiltrar} />
        {!date && (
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

      <div id="capturas" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 my-7">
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
    </section>
  );
}