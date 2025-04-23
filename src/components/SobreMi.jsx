import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaGitAlt, FaGithub, FaFigma
} from "react-icons/fa"
import { SiTailwindcss, SiMongodb, SiMysql, SiVite, SiExpress } from "react-icons/si"
import { useInView } from "react-intersection-observer"

function useCounter(to, duration, trigger) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const end = parseInt(to);
    if (start === end) return;
    const incrementTime = (duration / end) * 1000;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [to, duration, trigger]);

  return count;
}

const SobreMi = () => {
  const allSkills = {
    Frontend: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "React", icon: <FaReact className="text-cyan-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> },
    ],
    Backend: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
      { name: "Express", icon: <SiExpress className="text-gray-300" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
    ],
    Herramientas: [
      { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
      { name: "GitHub", icon: <FaGithub className="text-white" /> },
      { name: "Figma", icon: <FaFigma className="text-pink-500" /> },
      { name: "Vite", icon: <SiVite className="text-purple-400" /> },
    ]
  }

  const [activeCategory, setActiveCategory] = useState("Frontend")
  const { ref: contadorRef, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const experience = useCounter(2, 1.5, inView)
  const projects = useCounter(3, 2, inView)

  return (
    <section id="sobremí" className="py-20 bg-gray-50 dark:bg-[#0f172a] text-gray-900 dark:text-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block mb-2 text-sm px-4 py-1 bg-teal-500/10 text-teal-500 rounded-full">
            Sobre mí
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Conóceme mejor</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Soy un desarrollador web junior con pasión por aprender nuevas tecnologías y crear soluciones innovadoras.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Historia */}
          <div ref={contadorRef}>
            <h3 className="text-2xl font-semibold mb-4">Mi historia</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Soy un desarrollador web junior con pasión por aprender nuevas tecnologías y crear soluciones innovadoras. Mi objetivo es combinar diseño y funcionalidad para crear experiencias de usuario excepcionales.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Actualmente estoy enfocado en el desarrollo frontend con React, pero también tengo experiencia con Node.js y bases de datos. Me encanta resolver problemas y colaborar en equipos multidisciplinarios.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow">
                <div className="text-3xl font-bold text-teal-500 mb-1">{experience}+</div>
                <div className="text-gray-600 dark:text-gray-300">Años de experiencia</div>
              </div>
              <div className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow">
                <div className="text-3xl font-bold text-indigo-500 mb-1">{projects}+</div>
                <div className="text-gray-600 dark:text-gray-300">Proyectos completados</div>
              </div>
            </div>
          </div>

          {/* Habilidades */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Mis habilidades</h3>
            <div className="flex gap-2 mb-6">
              {Object.keys(allSkills).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`px-4 py-2 rounded text-sm font-medium transition-all duration-200 ${
                    activeCategory === key
                      ? "bg-black text-white dark:bg-white dark:text-black"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>

            <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <AnimatePresence mode="wait">
                {allSkills[activeCategory].map((skill) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center gap-3"
                  >
                    <div className="text-xl">{skill.icon}</div>
                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SobreMi;
