import { ArrowUpRight, Github } from "lucide-react"
import { perfil, proyectos } from "../data"
import { Reveal, SectionHeader, TechChip, btnSecondary } from "./ui"

// Vista previa: usa la captura si existe; si no, una mini interfaz ilustrada
const Preview = ({ proyecto, destacado }) => (
  <div
    className={`relative overflow-hidden border-line bg-surface-2/60 ${
      destacado ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] lg:border-r" : "aspect-[16/10] border-b"
    } ${destacado ? "border-b lg:border-b-0" : ""}`}
  >
    {proyecto.imagen ? (
      <img
        src={proyecto.imagen}
        alt={`Captura de ${proyecto.titulo}`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    ) : (
      <div className="absolute inset-0 p-5 transition-transform duration-500 group-hover:scale-[1.03]" aria-hidden="true">
        <div className="h-full rounded-xl border border-line bg-surface shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="ml-2 h-2 w-24 rounded-full bg-surface-2" />
          </div>
          <div className="grid h-[calc(100%-2rem)] grid-cols-[1fr_2fr] gap-3 p-3">
            <div className="space-y-2">
              <div className="h-2.5 w-3/4 rounded-full bg-accent" />
              <div className="h-2 w-full rounded-full bg-surface-2" />
              <div className="h-2 w-5/6 rounded-full bg-surface-2" />
              <div className="h-2 w-2/3 rounded-full bg-surface-2" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg border border-line bg-bg" />
              ))}
            </div>
          </div>
        </div>
        <span className="absolute bottom-7 right-8 whitespace-nowrap font-display text-5xl font-bold text-fg/5 md:text-6xl">
          {proyecto.titulo.split(" ")[0]}
        </span>
      </div>
    )}
  </div>
)

const Links = ({ proyecto }) => (
  <div className="flex items-center gap-4 text-sm">
    {proyecto.demo && (
      <a href={proyecto.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-fg hover:text-accent-ink">
        Ver demo <ArrowUpRight size={15} />
      </a>
    )}
    {proyecto.repo && (
      <a href={proyecto.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
        <Github size={15} /> Código
      </a>
    )}
  </div>
)

const ProyectoCard = ({ proyecto, index, destacado }) => (
  <article
    className={`group flex h-full overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 ${
      destacado ? "flex-col lg:grid lg:grid-cols-[1.2fr_1fr]" : "flex-col"
    }`}
  >
    <Preview proyecto={proyecto} destacado={destacado} />
    <div className={`flex flex-1 flex-col ${destacado ? "p-7 md:p-9" : "p-6"}`}>
      <div className="mb-3 flex items-center justify-between font-mono text-xs text-muted">
        <span>{proyecto.tipo}</span>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className={`font-display font-semibold tracking-tight ${destacado ? "text-3xl md:text-4xl" : "text-2xl"}`}>
        {proyecto.titulo}
      </h3>
      <p className={`mt-3 leading-relaxed text-muted ${destacado ? "text-lg" : ""}`}>{proyecto.descripcion}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {proyecto.tecnologias.map((t) => (
          <TechChip key={t} name={t} />
        ))}
      </div>
      <div className="mt-auto pt-6">
        <Links proyecto={proyecto} />
      </div>
    </div>
  </article>
)

const Proyectos = () => {
  const [destacado, ...resto] = proyectos

  return (
    <section id="proyectos" className="border-t border-line bg-surface-2/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader index="02" label="proyectos" title="Trabajo seleccionado">
          Una selección de proyectos donde puse en práctica diseño, frontend y consumo de APIs.
        </SectionHeader>

        <div className="grid gap-5 md:grid-cols-2">
          {destacado && (
            <Reveal className="md:col-span-2">
              <ProyectoCard proyecto={destacado} index={0} destacado />
            </Reveal>
          )}
          {resto.map((p, i) => (
            <Reveal key={p.titulo} delay={0.1 * (i + 1)}>
              <ProyectoCard proyecto={p} index={i + 1} />
            </Reveal>
          ))}
        </div>

        {perfil.github && (
          <Reveal className="mt-12 flex justify-center">
            <a href={perfil.github} target="_blank" rel="noreferrer" className={btnSecondary}>
              <Github size={16} /> Ver más en GitHub
            </a>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default Proyectos
