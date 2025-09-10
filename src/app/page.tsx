import { Captura } from "@/components/Captura";
import { Capturas } from "@/components/Capturas";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import Image from "next/image";


export default function Home() {


  return (
    <>
      <Header />
      <main>
          <Capturas />
      </main>
      <Footer />
    </>
  );
}
