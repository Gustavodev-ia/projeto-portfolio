import { Projeto } from "@/tipos/Projeto"

interface Props {
  projeto: Projeto
}

export default function CardProjeto({ projeto }: Props) {

  return (

    <div className="bg-gray-900 rounded-lg p-6">

      <h3 className="text-xl font-bold">
        {projeto.titulo}
      </h3>

      <p className="text-gray-400 mt-2">
        {projeto.descricao}
      </p>

      <a
        href={projeto.github}
        className="text-blue-400 mt-4 inline-block"
      >
        Ver no GitHub
      </a>

    </div>

  )

}