export default function Stack() {

  const tecnologias = [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MySQL",
    "MongoDB",
  ]

  return (

    <section className="py-32 max-w-6xl mx-auto px-6">

      <h2 className="text-3xl font-bold mb-12">
        <span className="text-green-400">03.</span> Tecnologias
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {tecnologias.map((tech, index) => (

          <div
            key={index}
            className="border border-slate-800 rounded-lg p-6 text-center hover:border-green-400 transition"
          >
            {tech}
          </div>

        ))}

      </div>

    </section>
  )
}