import { Header } from "@/components/Header";
import Image from "next/image";
import Link from "next/link";

export default function NotFound(){
    return (
        <>
            <Header />
            <div className="container mx-auto px-6 py-8 text-center text-white bg-darkblue-200 min-h-screen flex flex-col justify-center items-center">
                <h1 className="text-5xl font-bold mb-4 text-red-500">404 - Perdido em Marte</h1>
                <p className="text-xl mb-5 max-w-2xl">Ops! Parece que você está tão perdido quanto Matt Damon em Marte. Esta página não foi encontrada na nossa galáxia de capturas de tela marcianas.</p>
                
                <Image src="/imagem-404.jpg" alt="Imagem de perdido em marte" width={500} height={500} className="mb-12 rounded-lg shadow-lg"/>

                <p className="text-lg mb-5 max-w-xl">Não se preocupe, astronauta! Volte para a base antes que o oxigênio acabe.</p>
                <Link href="/" className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-lg transition duration-300">Retornar à Base</Link>
            </div>
        </>
    )
}