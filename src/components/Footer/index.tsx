import Link from "next/link";

export function Footer() {
    return (
        <footer id="footer" className="bg-gradient-to-r from-black via-gray-900 to-black text-white py-8 px-6 flex flex-col md:flex-row justify-between items-center gap-6 shadow-lg">
            {/* Logo Section */}
            <div className="text-2xl font-bold tracking-tight">
                UniverseEx 🚀
            </div>

            {/* Social Media Section */}
            <div className="flex gap-4">
                <Link 
                    href="https://www.instagram.com/nasa/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-lg hover:text-yellow-300 transition-colors duration-300 hover:underline underline-offset-4"
                >
                    Instagram
                </Link>
            </div>

            {/* Credits Section */}
            <div className="text-center md:text-right">
                <p className="text-lg">
                    Criado por{' '}
                    <Link 
                        href="https://linkedin.com/in/gabriel-meiki" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-yellow-300 transition-colors duration-300 hover:underline underline-offset-4"
                    >
                        Gabriel Meiki
                    </Link>
                </p>
            </div>
        </footer>
    );
}