import { useCallback, useState } from "react"

// Tema claro/oscuro: se guarda en localStorage y cambia con una transición suave de color
export default function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))

  const toggle = useCallback(() => {
    const root = document.documentElement
    const next = !root.classList.contains("dark")
    root.classList.add("theme-transition")
    root.classList.toggle("dark", next)
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#0B0D0E" : "#F6F6F2")
    try {
      localStorage.setItem("theme", next ? "dark" : "light")
    } catch {
      /* sin localStorage */
    }
    setDark(next)
    window.setTimeout(() => root.classList.remove("theme-transition"), 350)
  }, [])

  return { dark, toggle }
}
