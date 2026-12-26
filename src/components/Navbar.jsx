import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, Moon, Sun, X } from "lucide-react"
import { navLinks, perfil } from "../data"
import { btnPrimary } from "./ui"

const Navbar = ({ dark, onToggleTheme }) => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("inicio")
  const [scrolled, setScrolled] = useState(false)

  // Resalta la sección visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Bloquea el scroll con el menú móvil abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-lg" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="group flex items-center gap-1 font-mono text-lg font-medium" aria-label="Ir al inicio">
          {perfil.iniciales}
          <span className="h-2 w-2 rounded-full bg-accent transition-transform group-hover:scale-125" />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                active === id ? "text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute inset-x-3 -bottom-px h-px bg-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-line text-muted transition-colors hover:text-fg"
            aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? "sun" : "moon"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {dark ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href="#contacto" className={`${btnPrimary} hidden !px-4 !py-2 sm:inline-flex`}>
            Contactar
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-line md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line md:hidden"
            aria-label="Móvil"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map(({ id, label }, i) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 font-display text-xl ${
                    active === id ? "bg-surface text-fg" : "text-muted"
                  }`}
                >
                  {label}
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </a>
              ))}
              <a href="#contacto" onClick={() => setOpen(false)} className={`${btnPrimary} mt-3`}>
                Contactar
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
