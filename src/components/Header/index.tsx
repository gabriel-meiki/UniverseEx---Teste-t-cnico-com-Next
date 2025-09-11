import Link from "next/link";

export function Header() {
    return (
        <header className="bg-gradient-to-r from-gray-950 via-blue-950 to-gray-950 text-white py-4 px-6 flex justify-between items-center shadow-lg sticky top-0 z-50">
            <Link href="#header" className="text-2xl font-bold tracking-tight hover:text-yellow-300 transition-colors duration-300">
                UniverseEx 🚀
            </Link>
            <nav className="flex gap-6">
                <Link 
                    href="#section-capturas" 
                    className="text-lg hover:text-yellow-300 transition-colors duration-300 hover:underline underline-offset-4"
                >
                    Capturas de Marte
                </Link>
                <Link 
                    href="#footer" 
                    className="text-lg hover:text-yellow-300 transition-colors duration-300 hover:underline underline-offset-4"
                >
                    Fim da Jornada
                </Link>
            </nav>
        </header>
    );
}