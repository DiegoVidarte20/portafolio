import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const educacion = [
  {
    periodo: "2020 - 2023",
    titulo: "Grado en Desarrollo Web",
    institucion: "Universidad Ejemplo",
    descripcion: "Estudios centrados en desarrollo web, programación y diseño de interfaces."
  },
  {
    periodo: "2023",
    titulo: "Bootcamp de Desarrollo Frontend",
    institucion: "Academia Código",
    descripcion: "Formación intensiva en React, JavaScript moderno y desarrollo de aplicaciones web."
  },
  {
    periodo: "En curso",
    titulo: "Certificación en UX/UI Design",
    institucion: "Plataforma Online",
    descripcion: "Aprendiendo principios de diseño de experiencia de usuario e interfaces."
  }
]

export default function Educacion() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="educación" className="py-20 bg-white text-black dark:bg-[#0f172a] dark:text-white transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block mb-2 text-sm px-4 py-1 bg-teal-100 text-teal-700 rounded-full dark:bg-teal-500/10 dark:text-teal-400">
            Educación
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Mi formación académica</h2>
          <p className="text-gray-600 dark:text-gray-300">Mi trayectoria educativa y formación profesional.</p>
        </div>

        <div ref={ref} className="relative border-l border-gray-300 dark:border-gray-600 space-y-12">
          {educacion.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.2 }}
              className="relative pl-10"
            >
              <div className="absolute left-[-7px] top-1 w-4 h-4 rounded-full bg-white dark:bg-[#0f172a] border-4 border-[#0f172a] dark:border-white transition-colors duration-300"></div>
              <div className="bg-gray-100 dark:bg-[#1e293b] p-6 rounded-lg border border-gray-300 dark:border-gray-600 transition-colors duration-300">
                <span className="inline-block mb-2 text-xs font-medium px-3 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 rounded-full">
                  {item.periodo}
                </span>
                <h3 className="text-xl font-semibold mb-1">{item.titulo}</h3>
                <p className="text-gray-700 dark:text-gray-400 font-medium mb-2">{item.institucion}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{item.descripcion}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
