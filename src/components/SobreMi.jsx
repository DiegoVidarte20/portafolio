import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView } from "framer-motion"
import { Sparkles, MapPin, Code2 } from "lucide-react"
import { perfil, skills, stats } from "../data"
import { Reveal, SectionHeader, TechIcon } from "./ui"

// Contador que sube una sola vez cuando entra en pantalla
const Counter = ({ to, suffix }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setN(to)
      return
    }
    let frame
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min((t - start) / 1200, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to])

  return (
    <span ref={ref}>
      {n}
      <span className="text-accent-ink">{suffix}</span>
    </span>
  )
}

const card = "rounded-2xl border border-line bg-surface p-6 md:p-7"

const SobreMi = () => {
  const categorias = Object.keys(skills)
  const [cat, setCat] = useState(categorias[0])

  return (
    <section id="sobre-mi" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader index="01" label="sobre mí" title="Conóceme mejor">
          {perfil.bio}
        </SectionHeader>

        <div className="grid gap-4 md:grid-cols-6">
          {/* Historia */}
          <Reveal className={`${card} md:col-span-4 md:row-span-2`}>
            <div className="mb-5 flex items-center gap-2 text-sm text-muted">
              <Code2 size={16} className="text-accent-ink" /> Mi historia
            </div>
            <div className="space-y-4 text-lg leading-relaxed">
              {perfil.historia.map((p, i) => (
                <p key={i} className={i === 0 ? "text-fg" : "text-muted"}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Stats */}
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 + i * 0.1} className={`${card} md:col-span-2`}>
              <div className="font-display text-5xl font-semibold tracking-tight">
                <Counter to={s.valor} suffix={s.sufijo} />
              </div>
              <p className="mt-2 text-muted">{s.label}</p>
            </Reveal>
          ))}

          {/* Stack */}
          <Reveal delay={0.1} className={`${card} md:col-span-4`}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-muted">Mi stack</span>
              <div className="flex rounded-lg border border-line bg-surface-2/60 p-1" role="tablist">
                {categorias.map((c) => (
                  <button
                    key={c}
                    role="tab"
                    aria-selected={cat === c}
                    onClick={() => setCat(c)}
                    className={`relative cursor-pointer rounded-md px-3 py-1.5 text-sm transition-colors ${
                      cat === c ? "text-on-accent" : "text-muted hover:text-fg"
                    }`}
                  >
                    {cat === c && (
                      <motion.span
                        layoutId="skill-tab"
                        className="absolute inset-0 rounded-md bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{c}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {skills[cat].map((name, i) => (
                  <motion.div
                    key={cat + name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, delay: i * 0.04 }}
                    className="flex items-center gap-3 rounded-xl border border-line bg-bg px-4 py-3 transition-colors hover:border-accent/60"
                  >
                    <span className="text-xl">
                      <TechIcon name={name} />
                    </span>
                    <span className="text-sm">{name}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Aprendiendo + ubicación */}
          <Reveal delay={0.2} className={`${card} flex flex-col justify-between gap-6 md:col-span-2`}>
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm text-muted">
                <Sparkles size={16} className="text-accent-ink" /> Aprendiendo ahora
              </div>
              <div className="flex flex-wrap gap-2">
                {perfil.aprendiendo.map((a) => (
                  <span key={a} className="rounded-full border border-dashed border-line px-3 py-1 font-mono text-xs">
                    {a}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-line pt-4 text-sm text-muted">
              <MapPin size={15} /> Basado en {perfil.ubicacion}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default SobreMi
