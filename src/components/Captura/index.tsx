import Image from "next/image";
import Link from "next/link";

interface CapturaProps {
  camera: string;
  camera_full_name: string;
  img_src: string;
  earth_date: string;
  rover: string;
}

export function Captura({camera, camera_full_name, img_src, earth_date, rover }: CapturaProps) {

    const altPersonalizado = `Imagem do recorte da superfície de marte retirada pelo rover ${rover} e pela câmera ${camera}`

    return (
        <div className="bg-gradient-to-br from-black to-gray-900 text-white rounded-lg shadow-xl p-6 w-[450px] h-[480px] max-w-full mx-auto transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
        <div className="relative w-full h-70 mb-4">
            <Image
            src={img_src}
            alt={altPersonalizado}
            fill
            className="object-cover rounded-md transition-transform duration-300 hover:scale-100"
            />
        </div>
        <div className="space-y-3">
            <h2 className="text-lg font-semibold text-orange-300">
            Data: {earth_date}
            </h2>
            <h2 className="text-lg font-semibold text-white">
            Rover: {rover}
            </h2>
            <h2 className="text-lg font-semibold text-white">
            Câmera: {camera} | {camera_full_name}
            </h2>
        </div>
    </div>
    );
}