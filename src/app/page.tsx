import Image from "next/image";
import imgHome from '../../public/hero.svg'

export default function Home() {
  return (
    <main className="flex items-center flex-col bg-gray-100 justify-center min-h-[calc(100vh-80px)]">
       <h2 className="font-medium text-2xl mb-2 text-black">Gerencie sua empresa</h2>
       <h1 className="font-bold text-3xl mb-8 text-blue-600 md:text-4xl">Atendimento, clientes</h1>
       <Image
        src={imgHome}
        alt="Imagem de uma pessoa trabalhando em um notebook"
        priority
        width={600}
        className="max-w-sm md:max-w-xl"
       />
    </main>
  );
}
