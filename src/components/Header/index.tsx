'use client'

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-gray-950 via-blue-950 to-gray-950 text-white py-4 px-4 sm:px-6 flex justify-between items-center shadow-lg sticky top-0 z-50">
      <Link href="/" className="text-2xl font-bold tracking-tight hover:text-yellow-300 transition-colors duration-300">
        <Image
          src="/images/logo-universeExDeitado.png"
          alt="logo da UniverseEx"
          width={200}
          height={80}
          className="w-32 sm:w-48 md:w-60"
          priority
        />
      </Link>
      <nav className="hidden md:flex gap-6">
        <Link
          href="#section-capturas"
          className="text-lg hover:text-yellow-300 transition-colors duration-300 hover:underline underline-offset-4"
        >
          Capturas de Marte
        </Link>
        <Link
          href="/#footer"
          className="text-lg hover:text-yellow-300 transition-colors duration-300 hover:underline underline-offset-4"
        >
          Fim da Jornada
        </Link>
      </nav>
      <button
        className="md:hidden text-white focus:outline-none"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <Image
          src={isMenuOpen ? "/images/close.png" : "/images/hamburger.png"}
          alt={isMenuOpen ? "Close menu" : "Open menu"}
          width={24}
          height={24}
          className="w-6 h-6"
        />
      </button>
      {isMenuOpen && (
        <nav className="absolute top-full left-0 w-full bg-gradient-to-r from-gray-950 via-blue-950 to-gray-950 text-white flex flex-col items-center gap-4 py-6 md:hidden shadow-lg">
          <Link
            href="#section-capturas"
            className="text-lg hover:text-yellow-300 transition-colors duration-300 hover:underline underline-offset-4"
            onClick={toggleMenu}
          >
            Capturas de Marte
          </Link>
          <Link
            href="/#footer"
            className="text-lg hover:text-yellow-300 transition-colors duration-300 hover:underline underline-offset-4"
            onClick={toggleMenu}
          >
            Fim da Jornada
          </Link>
        </nav>
      )}
    </header>
  );
}