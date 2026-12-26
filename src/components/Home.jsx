import { MotionConfig } from "framer-motion"
import Navbar from "./Navbar"
import Hero from "./Hero"
import SobreMi from "./SobreMi"
import Proyectos from "./Proyectos"
import Trayectoria from "./Educación"
import Contacto from "./Contacto"
import Footer from "./Footer"
import useTheme from "./useTheme"

const Home = () => {
  const { dark, toggle } = useTheme()

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-fg">
        <a
          href="#sobre-mi"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Saltar al contenido
        </a>
        <Navbar dark={dark} onToggleTheme={toggle} />
        <main>
          <Hero />
          <SobreMi />
          <Proyectos />
          <Trayectoria />
          <Contacto />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default Home
