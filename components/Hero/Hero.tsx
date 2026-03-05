import { FaGithub, FaLinkedin } from "react-icons/fa"
import { MdEmail } from "react-icons/md"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center">

      <div className="max-w-6xl mx-auto px-6">

        <p className="text-green-400 mb-6">
          Olá, me chamo
        </p>

        <h1 className="text-6xl md:text-7xl font-bold text-gray-200">
          Gustavo Rodrigues.
        </h1>

        <h2 className="text-5xl md:text-6xl font-bold text-gray-500 mt-4">
          Eu construo coisas para a web.
        </h2>

        <p className="text-gray-400 max-w-xl mt-6 text-lg">
          Sou desenvolvedor fullstack especializado em criar experiências
          digitais excepcionais. Atualmente focado em construir produtos
          acessíveis e centrados no usuário.
        </p>

        <div className="flex items-center gap-6 mt-10">

          {/* BOTÃO PROJETOS */}
          <a href="#projetos">
            <button className="border border-green-400 text-green-400 px-6 py-3 rounded hover:bg-green-400 hover:text-black transition">
              Ver Projetos
            </button>
          </a>

          {/* REDES SOCIAIS */}
          <div className="flex gap-5 text-2xl text-gray-400">

            <a
              href="https://github.com/Gustavodev-ia"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="hover:text-green-400 cursor-pointer" />
            </a>

            <a
              href="https://www.linkedin.com/in/gustavo-rodrigues-aa466a349/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="hover:text-green-400 cursor-pointer" />
            </a>

            <a href="mailto:seuemail@email.com">
              <MdEmail className="hover:text-green-400 cursor-pointer" />
            </a>

          </div>

        </div>

      </div>

    </section>
  )
}