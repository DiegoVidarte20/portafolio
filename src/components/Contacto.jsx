import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Check, CheckCircle, Copy, Github, Linkedin, Loader2, Mail, Send, XCircle } from "lucide-react"
import emailjs from "@emailjs/browser"
import { perfil } from "../data"
import { Reveal, SectionHeader, btnPrimary } from "./ui"

// Las claves se leen de .env en local (ver .env.example) y de los secretos del repo en GitHub Actions.
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

// Sin las claves el formulario no puede enviar, así que se oculta hasta que existan.
const formularioActivo = Object.values(EMAILJS).every(Boolean)

const input =
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-fg placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"

const Campo = ({ label, children }) => (
  <label className="block">
    <span className="mb-2 block text-sm text-muted">{label}</span>
    {children}
  </label>
)

const Contacto = () => {
  const form = useRef(null)
  const [estado, setEstado] = useState("idle") // idle | sending | ok | error
  const [copiado, setCopiado] = useState(false)

  const enviar = async (e) => {
    e.preventDefault()
    setEstado("sending")
    try {
      await emailjs.sendForm(EMAILJS.service, EMAILJS.template, form.current, EMAILJS.publicKey)
      setEstado("ok")
      form.current.reset()
    } catch (error) {
      console.error("Falló el envío de EmailJS:", error)
      setEstado("error")
    }
  }

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1800)
    } catch {
      window.location.href = `mailto:${perfil.email}`
    }
  }

  const canales = [
    perfil.github && { href: perfil.github, label: "GitHub", valor: perfil.github.replace("https://", ""), icon: Github },
    perfil.linkedin && { href: perfil.linkedin, label: "LinkedIn", valor: perfil.linkedin.replace(/https?:\/\/(www\.)?/, ""), icon: Linkedin },
  ].filter(Boolean)

  return (
    <section id="contacto" className="border-t border-line bg-surface-2/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader index="04" label="contacto" title="¿Hablamos?">
          ¿Tienes un proyecto, una oferta o solo quieres saludar? Escríbeme y te respondo lo antes posible.
        </SectionHeader>

        <div className={`grid gap-5 ${formularioActivo ? "lg:grid-cols-[1fr_1.4fr]" : ""}`}>
          {/* Canales */}
          <Reveal className="flex flex-col gap-4">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <div className="mb-4 flex items-center gap-2 text-sm text-muted">
                <Mail size={16} className="text-accent-ink" /> Email
              </div>
              <a href={`mailto:${perfil.email}`} className="block break-all font-display text-xl font-medium hover:text-accent-ink md:text-2xl">
                {perfil.email}
              </a>
              <button
                onClick={copiarEmail}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                {copiado ? <Check size={14} className="text-accent-ink" /> : <Copy size={14} />}
                {copiado ? "¡Copiado!" : "Copiar email"}
              </button>
            </div>

            {canales.map(({ href, label, valor, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/50"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2">
                  <Icon size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="block truncate">{valor}</span>
                </span>
                <ArrowUpRight size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink" />
              </a>
            ))}
          </Reveal>

          {/* Formulario */}
          {formularioActivo && (
            <Reveal delay={0.1}>
              <form ref={form} onSubmit={enviar} className="space-y-5 rounded-2xl border border-line bg-surface p-6 md:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Campo label="Nombre">
                    <input type="text" name="name" required autoComplete="name" placeholder="Tu nombre" className={input} />
                  </Campo>
                  <Campo label="Email">
                    <input type="email" name="email" required autoComplete="email" placeholder="tu@correo.com" className={input} />
                  </Campo>
                </div>
                <Campo label="Asunto">
                  <input type="text" name="title" required placeholder="¿De qué quieres hablar?" className={input} />
                </Campo>
                <Campo label="Mensaje">
                  <textarea name="message" rows={5} required placeholder="Cuéntame un poco más..." className={`${input} resize-y`} />
                </Campo>
                <button type="submit" disabled={estado === "sending"} className={`${btnPrimary} w-full !py-3 disabled:opacity-70`}>
                  {estado === "sending" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensaje <Send size={15} />
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          )}
        </div>
      </div>

      {/* Modal de resultado */}
      <AnimatePresence>
        {(estado === "ok" || estado === "error") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-5 backdrop-blur-sm"
            onClick={() => setEstado("idle")}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl border border-line bg-surface p-7 text-center"
            >
              {estado === "ok" ? (
                <CheckCircle className="mx-auto mb-4 h-11 w-11 text-accent-ink" />
              ) : (
                <XCircle className="mx-auto mb-4 h-11 w-11 text-red-500" />
              )}
              <h3 className="font-display text-xl font-semibold">
                {estado === "ok" ? "¡Mensaje enviado!" : "No se pudo enviar"}
              </h3>
              <p className="mt-2 text-muted">
                {estado === "ok"
                  ? "Gracias por escribir, te respondo pronto."
                  : `Inténtalo de nuevo o escríbeme directo a ${perfil.email}.`}
              </p>
              <button onClick={() => setEstado("idle")} className={`${btnPrimary} mt-6 w-full`} autoFocus>
                Cerrar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Contacto
