import { motion } from "framer-motion"
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaFigma, FaDatabase,
} from "react-icons/fa"
import { SiMongodb, SiTailwindcss, SiMysql, SiVite, SiExpress } from "react-icons/si"
import { TbApi } from "react-icons/tb"

// Íconos de tecnologías con sus colores de marca (legibles en claro y oscuro)
const techIcons = {
  React: <FaReact className="text-[#149ECA] dark:text-[#61DAFB]" />,
  "Node.js": <FaNodeJs className="text-[#5FA04E]" />,
  MongoDB: <SiMongodb className="text-[#47A248]" />,
  JavaScript: <FaJs className="text-[#C9A800] dark:text-[#F7DF1E]" />,
  HTML: <FaHtml5 className="text-[#E34F26]" />,
  CSS: <FaCss3Alt className="text-[#1572B6] dark:text-[#3B9BE0]" />,
  "Tailwind CSS": <SiTailwindcss className="text-[#06B6D4]" />,
  "API REST": <TbApi className="text-muted" />,
  Express: <SiExpress className="text-fg" />,
  MySQL: <SiMysql className="text-[#4479A1] dark:text-[#6FA8D6]" />,
  Git: <FaGitAlt className="text-[#F05032]" />,
  GitHub: <FaGithub className="text-fg" />,
  Figma: <FaFigma className="text-[#F24E1E]" />,
  Vite: <SiVite className="text-[#8E6CFF]" />,
}

export const TechIcon = ({ name }) => techIcons[name] ?? <FaDatabase className="text-muted" />

export const TechChip = ({ name }) => (
  <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-2/60 px-2.5 py-1 font-mono text-xs text-fg">
    <TechIcon name={name} />
    {name}
  </span>
)

// Encabezado de sección: número + etiqueta mono, título grande alineado a la izquierda
export const SectionHeader = ({ index, label, title, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.5 }}
    className="mb-12 max-w-2xl"
  >
    <p className="mb-3 font-mono text-sm text-accent-ink">
      <span className="text-muted">{index} /</span> {label}
    </p>
    <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
    {children && <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>}
  </motion.div>
)

// Aparición al hacer scroll
export const Reveal = ({ children, delay = 0, className = "", y = 20 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay }}
    className={className}
  >
    {children}
  </motion.div>
)

// Botones
const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"

export const btnPrimary = `${base} bg-accent text-on-accent hover:brightness-95 active:scale-[0.98]`
export const btnSecondary = `${base} border border-line bg-surface text-fg hover:border-fg/30 hover:bg-surface-2 active:scale-[0.98]`
