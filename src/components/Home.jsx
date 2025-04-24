import { useState, useEffect } from "react"
import { Sun, Moon, Github, Linkedin, Mail, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import SobreMi from "./SobreMi"
import Proyectos from "./Proyectos"
import Educacion from "./Educación"
import Contacto from "./Contacto"
import Footer from "./Footer"

const slideVariants = {
  initial: (direction) => ({
    x: direction === "dark" ? 100 : -100,
    opacity: 0
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3 }
  },
  exit: (direction) => ({
    x: direction === "dark" ? -100 : 100,
    opacity: 0,
    transition: { duration: 0.5 }
  })
}

const Home = () => {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode)
  }, [darkMode])

  return (
    <AnimatePresence mode="wait" custom={darkMode ? "dark" : "light"}>
      <motion.div
        key={darkMode ? "dark" : "light"}
        custom={darkMode ? "dark" : "light"}
        variants={slideVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="bg-gray-50 dark:bg-[#0f172a] text-gray-900 dark:text-gray-100 font-sans min-h-screen"
      >
        {/* Navbar */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
          <div className="container mx-auto px-4 flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-indigo-500 flex items-center justify-center text-white font-bold">
                DV
              </div>
              <span className="font-bold text-xl hidden sm:block">Diego Vidarte</span>
            </div>

            <nav className="hidden md:flex items-center gap-4">
              {["Inicio", "Sobre mí", "Proyectos", "Educación", "Contacto"].map((text, i) => (
                <a key={i} href={`#${text.toLowerCase().replace(" ", "")}`} className="hover:text-teal-500 dark:hover:text-teal-400 px-4 py-2">
                  {text}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 transition cursor-pointer">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button className="bg-gradient-to-r from-teal-500 to-indigo-500 hover:from-teal-600 hover:to-indigo-600 text-white px-4 py-2 rounded-md font-semibold">
                Contáctar
              </button>
            </div>
          </div>
        </header>

        <main className="pt-20">
          {/* Hero */}
          <section id="inicio" className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-10 px-4 py-20 max-w-7xl mx-auto">
            <div className="max-w-xl text-center md:text-left">
              <div className="inline-block px-4 py-1 text-sm bg-teal-500/10 text-teal-500 rounded-full mb-4">
                Desarrollador Web Junior
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                Hola, soy <span className="bg-gradient-to-r from-teal-500 to-indigo-500 bg-clip-text text-transparent">Diego Vidarte</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                Desarrollador frontend apasionado por crear experiencias web atractivas y funcionales.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button className="bg-gradient-to-r from-teal-500 to-indigo-500 text-white px-6 py-2 rounded-md flex items-center gap-2">
                  Ver proyectos <ArrowRight size={16} />
                </button>
                <button className="bg-black text-white px-6 py-2 rounded-md">
                  Descargar CV
                </button>
              </div>
              <div className="flex gap-4 justify-center md:justify-start mt-8">
                <a href="#" className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:text-teal-500">
                  <Github size={20} />
                </a>
                <a href="#" className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:text-teal-500">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:text-teal-500">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            <div className="w-64 h-64 md:w-96 md:h-96 rounded-full bg-gray-200 flex items-center justify-center">
              <img src="/placeholder.svg" alt="Foto" className="w-full h-full object-cover rounded-full" />
            </div>
          </section>

          <SobreMi />
          <Proyectos />
          <Educacion />
          <Contacto />
          <Footer />
        </main>
      </motion.div>
    </AnimatePresence>
  )
}

export default Home
