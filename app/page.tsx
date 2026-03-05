
import Sobre from "@/components/Sobre/Sobre"
import Hero from "../components/Hero/Hero"
import Navbar from "@/components/Navbar/NavBar"
import Projetos from "@/components/Projetos/Projetos"
import Stack from "@/components/Stack/Stack"
import Contato from "@/components/Contato/Contato"


export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <Sobre />

      <Projetos />

      <Stack />

      <Contato />

    </main>
  )
}