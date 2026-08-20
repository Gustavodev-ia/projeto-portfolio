export default function Contato() {

  return (

    <section id="contato" className="py-32 text-center">

      <h2 className="text-3xl font-bold mb-6">
        <span className="text-green-400">04.</span> Contato
      </h2>

      <p className="text-gray-400 max-w-xl mx-auto mb-10">
        Estou aberto a oportunidades, projetos e colaborações.
        Se quiser conversar, fique à vontade para entrar em contato.
      </p>

      <a
        href="mailto:gustavo.desenvolvedor88@gmail.com"
        className="border border-green-400 text-green-400 px-8 py-4 rounded hover:bg-green-400 hover:text-black transition"
      >
        Enviar Email
      </a>

    </section>

  )
}