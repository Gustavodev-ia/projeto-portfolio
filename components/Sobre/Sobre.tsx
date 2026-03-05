import Image from "next/image"
import foto from '../../public/foto.jpg'

export default function Sobre() {
  return (
    <section id="sobre" className="py-32 max-w-6xl mx-auto px-6">

      <h2 className="text-3xl font-bold mb-10">
        <span className="text-green-400">01.</span> Sobre mim
      </h2>

      <div className="grid md:grid-cols-2 gap-12">

        <div className="text-gray-400 space-y-4">

          <p>
            Olá! Meu nome é Gustavo e sou desenvolvedor fullstack apaixonado
            por tecnologia e criação de soluções digitais.
          </p>

          <p>
            Tenho experiência no desenvolvimento de aplicações usando
            JavaScript, TypeScript, Node.js e React.
          </p>

          <p>
            Atualmente trabalho criando APIs, sistemas web e aplicações
            modernas focadas em performance e experiência do usuário.
          </p>

          <p className="text-green-400">
            Algumas tecnologias que utilizo:
          </p>

          <ul className="grid grid-cols-2 gap-2 text-sm">

            
            <li>▹ JavaScript</li>
            <li>▹ TypeScript</li>
            <li>▹ React</li>
            <li>▹ Next.js</li>
            <li>▹ Node.js</li>
            <li>▹ MySQL</li>

          </ul>

        </div>

        <div className="flex justify-center">

          <div className="w-64 h-64 border-2 border-green-400 rounded-lg flex items-center justify-center text-gray-400">
            <Image
                src={foto}
                alt="Foto Gustavo"
                width={260}
                height={260}
                className="rounded-lg border-2 border-green-400"
            />
          </div>

        </div>

      </div>

    </section>
  )
}