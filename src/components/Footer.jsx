import { ArrowUp, Github, Linkedin, Mail } from "lucide-react"
import { perfil } from "../data"

const Footer = () => {
  const links = [
    { href: perfil.github, label: "GitHub", icon: Github },
    { href: perfil.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: perfil.email && `mailto:${perfil.email}`, label: "Email", icon: Mail },
  ].filter((l) => l.href)

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <a href="#inicio" className="inline-flex items-center gap-1 font-mono text-lg font-medium">
              {perfil.iniciales}
              <span className="h-2 w-2 rounded-full bg-accent" />
            </a>
            <p className="mt-3 max-w-sm text-muted">{perfil.titular}</p>
          </div>

          <div className="flex items-center gap-2">
            {links.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <Icon size={17} />
              </a>
            ))}
            <a
              href="#inicio"
              aria-label="Volver arriba"
              className="ml-2 grid h-10 w-10 place-items-center rounded-lg bg-accent text-on-accent transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp size={17} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} {perfil.nombre}</span>
          <span>Hecho con React + Tailwind</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
