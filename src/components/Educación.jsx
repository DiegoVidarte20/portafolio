import { motion } from "framer-motion"
import { trayectoria } from "../data"
import { SectionHeader } from "./ui"

// Trayectoria: formación y experiencia en una sola línea de tiempo
export default function Trayectoria() {
  return (
    <section id="trayectoria" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader index="03" label="trayectoria" title="De dónde vengo">
            Mi formación y el camino que me trajo al desarrollo frontend.
          </SectionHeader>
        </div>

        <ol className="relative">
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-line" aria-hidden="true" />
          {trayectoria.map((item, i) => (
            <motion.li
              key={item.titulo}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative pb-10 pl-10 last:pb-0"
            >
              <span
                className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 ${
                  i === 0 ? "border-accent bg-accent" : "border-line bg-bg group-hover:border-accent"
                } transition-colors`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                <span className={i === 0 ? "text-accent-ink" : "text-muted"}>{item.periodo}</span>
                <span className="rounded-full border border-line px-2 py-0.5 text-muted">{item.tipo}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight md:text-2xl">{item.titulo}</h3>
              <p className="mt-1 text-fg/80">{item.lugar}</p>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{item.descripcion}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
