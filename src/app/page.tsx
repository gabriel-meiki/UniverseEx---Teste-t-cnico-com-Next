import { Apresentacao } from "@/components/Apresentacao";
import { Captura } from "@/components/Captura";
import { Capturas } from "@/components/Capturas";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  metadataBase: new URL("https://universe-ex-sable.vercel.app/"),
  title: "UniverseEx - As Melhores Capturas de Marte da NASA",
  description: "Explore imagens incríveis de Marte diretamente da NASA. Descubra a superfície marciana com a UniverseEx, sua base para aventuras cósmicas!",
  openGraph: {
    title: "UniverseEx - As Melhores Capturas de Marte da NASA",
    description: "Explore imagens incríveis de Marte diretamente da NASA. Descubra a superfície marciana com a UniverseEx, sua base para aventuras cósmicas!",
    images: "/logo-universeEx.png",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UniverseEx - As Melhores Capturas de Marte da NASA",
    description: "Explore imagens incríveis de Marte diretamente da NASA com a UniverseEx!",
    images: "/logo-universeEx.png",
  },

  robots: {
    index: true,
    follow: true,
    noarchive: false,
    nosnippet: false,
    noimageindex: false,
    nocache: false,
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-gradient-to-r from-gray-950 via-blue-950 to-gray-950 py-8">
          <Apresentacao />
          <Capturas />
      </main>
      <Footer />
    </div>
  );
}