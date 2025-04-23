import { Github, Linkedin, Mail } from "lucide-react"

const Footer = () => {
  return (
    <footer className="py-8 bg-gray-100 text-gray-700 dark:bg-[#0f172a] dark:text-gray-300 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
            DV
          </div>
          <span className="font-semibold">Diego Vidarte</span>
        </div>

        <div className="text-sm">© {new Date().getFullYear()} Diego Vidarte. Todos los derechos reservados.</div>

        <div className="flex gap-4">
          <a
            href="#"
            className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href="#"
            className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="#"
            className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
