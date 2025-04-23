import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaDatabase
} from "react-icons/fa"
import { SiMongodb, SiTailwindcss, SiApachespark } from "react-icons/si"

const iconMap = {
  "React": <FaReact className="text-cyan-400" />,
  "Node.js": <FaNodeJs className="text-green-600" />,
  "MongoDB": <SiMongodb className="text-green-500" />,
  "JavaScript": <FaJs className="text-yellow-400" />,
  "HTML": <FaHtml5 className="text-orange-500" />,
  "CSS": <FaCss3Alt className="text-blue-500" />,
  "Tailwind CSS": <SiTailwindcss className="text-teal-400" />,
  "API REST": <SiApachespark className="text-orange-400" />,
}

const proyectos = [
  {
    title: "E-commerce App",
    description: "Una aplicación de comercio electrónico con carrito de compras y pasarela de pago.",
    technologies: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Task Manager",
    description: "Aplicación para gestionar tareas diarias con funcionalidad de arrastrar y soltar.",
    technologies: ["JavaScript", "HTML", "CSS"],
  },
  {
    title: "Weather App",
    description: "Aplicación que muestra el clima actual y pronóstico utilizando una API externa.",
    technologies: ["React", "API REST", "Tailwind CSS"],
  },
]

const Proyectos = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="proyectos" className="py-20 bg-white text-black dark:bg-[#0f172a] dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block mb-2 text-sm px-4 py-1 bg-teal-100 text-teal-600 rounded-full dark:bg-teal-500/10 dark:text-teal-400">
            Proyectos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Mi trabajo reciente</h2>
          <p className="text-gray-700 dark:text-gray-300">
            Aquí hay una selección de proyectos en los que he trabajado recientemente.
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {proyectos.map((proyecto, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.2 }}
              className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm"
            >
              <div className="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <span className="text-gray-500">[Imagen]</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{proyecto.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">{proyecto.description}</p>
                <div className="flex flex-wrap gap-2">
                  {proyecto.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {iconMap[tech] || <FaDatabase />} {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-black text-white px-6 py-2 rounded-md border border-gray-600 hover:bg-gray-900 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition-colors">
            Ver más proyectos
          </button>
        </div>
      </div>
    </section>
  )
}

export default Proyectos;
