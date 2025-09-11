import { Captura } from "@/components/Captura";
import { Capturas } from "@/components/Capturas";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import Image from "next/image";


export default function Home() {


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-gradient-to-r from-gray-950 via-blue-950 to-gray-950 py-5">
        <Capturas />
      </main>
      <Footer />
    </div>
  );
}
