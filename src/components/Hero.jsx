import { motion } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { perfil, skills } from "../data"
import { btnPrimary, btnSecondary } from "./ui"

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const socials = [
  { href: perfil.github, label: "GitHub", icon: Github },
  { href: perfil.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: perfil.email && `mailto:${perfil.email}`, label: "Email", icon: Mail },
].filter((s) => s.href)

// Tarjeta tipo editor de código en lugar de la foto
const CodeCard = () => {
  const stack = [...skills.Frontend.slice(-2), ...skills.Backend.slice(0, 1)]
  return (
    <div className="relative w-full min-w-0 max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/10 dark:shadow-black/40">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          <span className="ml-3 font-mono text-xs text-muted">diego.js</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-fg">
          <code>
            <span className="text-muted">{"// hola, gracias por pasar"}</span>
            {"\n"}
            <span className="text-[#C678DD]">const</span> <span className="text-accent-ink">diego</span> = {"{"}
            {"\n"}  rol: <span className="text-[#3F8F3E] dark:text-[#A5D6A7]">{`"${perfil.rol}"`}</span>,
            {"\n"}  ubicacion: <span className="text-[#3F8F3E] dark:text-[#A5D6A7]">{`"${perfil.ubicacion}"`}</span>,
            {"\n"}  stack: [
            {stack.map((s, i) => (
              <span key={s}>
                <span className="text-[#3F8F3E] dark:text-[#A5D6A7]">{`"${s}"`}</span>
                {i < stack.length - 1 ? ", " : ""}
              </span>
            ))}
            ],
            {"\n"}  disponible: <span className="text-[#D19A66]">{String(perfil.disponible)}</span>,
            {"\n"}
            {"}"}
            <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          </code>
        </pre>
      </div>
    </div>
  )
}

const Hero = () => (
  <section id="inicio" className="relative overflow-hidden">
    <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

    <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-20 pt-28 lg:grid-cols-[1.15fr_1fr]">
      <div className="min-w-0">
        {perfil.disponible && (
          <motion.div
            {...fade(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-accent" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            Disponible para nuevos proyectos
          </motion.div>
        )}

        <motion.p {...fade(0.05)} className="mb-2 font-mono text-sm text-accent-ink">
          {perfil.rol}
        </motion.p>

        <motion.h1
          {...fade(0.1)}
          className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {perfil.nombre}
          <span className="text-accent-ink">.</span>
        </motion.h1>

        <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          {perfil.titular}
        </motion.p>

        <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap gap-3">
          <a href="#proyectos" className={`${btnPrimary} group`}>
            Ver proyectos
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          {perfil.cv ? (
            <a href={perfil.cv} download className={btnSecondary}>
              <Download size={16} /> Descargar CV
            </a>
          ) : (
            <a href="#contacto" className={btnSecondary}>
              Hablemos
            </a>
          )}
        </motion.div>

        <motion.div {...fade(0.4)} className="mt-10 flex items-center gap-5 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} /> {perfil.ubicacion}
          </span>
          <span className="h-4 w-px bg-line" />
          <div className="flex gap-1">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-surface hover:text-fg"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="flex min-w-0 justify-center lg:justify-end"
      >
        <CodeCard />
      </motion.div>
    </div>
  </section>
)

export default Hero
