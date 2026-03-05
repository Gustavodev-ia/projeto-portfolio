import Link from "next/link"

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full backdrop-blur-md border-b border-slate-800 z-50">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-6">

        {/* LOGO */}
        <Link href="/">
          <h1 className="text-green-400 font-bold text-xl cursor-pointer">
            {"<GR />"}
          </h1>
        </Link>

        {/* MENU */}
        <ul className="flex gap-8 text-gray-400">

          <li>
            <Link
              href="#sobre"
              className="hover:text-green-400 transition"
            >
              <span className="text-green-400">01.</span> Sobre
            </Link>
          </li>

          <li>
            <Link
              href="#projetos"
              className="hover:text-green-400 transition"
            >
              <span className="text-green-400">02.</span> Projetos
            </Link>
          </li>

          <li>
            <Link
              href="#contato"
              className="hover:text-green-400 transition"
            >
              <span className="text-green-400">03.</span> Contato
            </Link>
          </li>

        </ul>

      </nav>
    </header>
  )
}