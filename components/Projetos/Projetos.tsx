import { projetos } from "@/dados/projetos"
import { FaGithub } from "react-icons/fa"
import { FiExternalLink } from "react-icons/fi"

export default function Projetos() {
  return (
    <section id="projetos" className="py-32 max-w-6xl mx-auto px-6">

      <h2 className="text-3xl font-bold mb-16">
        <span className="text-green-400">02.</span> Projetos
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

        {projetos.map((projeto, index) => (

          <div
            key={index}
            className="bg-slate-900 p-6 rounded-lg border border-slate-800 hover:border-green-400 transition flex flex-col justify-between"
          >

            <div>

              <h3 className="text-xl font-bold text-gray-200">
                {projeto.titulo}
              </h3>

              <p className="text-gray-400 mt-4">
                {projeto.descricao}
              </p>

              <ul className="text-sm text-gray-500 mt-4 space-y-1">

                {projeto.detalhes.map((item, i) => (
                  <li key={i}>▹ {item}</li>
                ))}

              </ul>

            </div>

            <div className="mt-6">

              <div className="flex flex-wrap gap-2 mb-4">

                {projeto.tecnologias.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs text-green-400 border border-green-400 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}

              </div>

              <div className="flex gap-4 text-xl text-gray-400">

                <a href={projeto.github} target="_blank">
                  <FaGithub className="hover:text-green-400 cursor-pointer"/>
                </a>

                {projeto.demo && (
                  <a href={projeto.demo} target="_blank">
                    <FiExternalLink className="hover:text-green-400 cursor-pointer"/>
                  </a>
                )}

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}