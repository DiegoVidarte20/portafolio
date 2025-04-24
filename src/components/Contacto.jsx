import { Mail, Github, Linkedin, CheckCircle, XCircle  } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useRef, useState } from "react"
import emailjs from "@emailjs/browser"

const Contacto = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const form = useRef()
  const [showModal, setShowModal] = useState(false)
  const [isSuccess, setIsSuccess] = useState(true)
  const [message, setMessage] = useState("")

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm("service_2opwk17", "template_2bkic29", form.current, "Sz6kzuQYMbyjRZuLF")
      .then(
        () => {
          setMessage("Mensaje enviado con éxito 🎉")
          setIsSuccess(true)
          setShowModal(true)
          form.current.reset()
        },
        (error) => {
          setMessage("Error al enviar el mensaje ❌")
          setIsSuccess(false)
          setShowModal(true)
        }
      )
  }
  


  return (
    <section id="contacto" className="py-20 bg-white text-black dark:bg-[#0f172a] dark:text-white transition-colors duration-300">
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white dark:bg-gray-800 text-center p-6 rounded-lg shadow-lg w-full max-w-sm animate-fade-in-up">
            <div className="flex justify-center mb-4">
              {isSuccess ? (
                <CheckCircle className="text-green-500 w-10 h-10" />
              ) : (
                <XCircle className="text-red-500 w-10 h-10" />
              )}
            </div>
            <p className="text-gray-800 dark:text-gray-100">{message}</p>
            <button
              className="mt-4 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded"
              onClick={() => setShowModal(false)}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block mb-2 text-sm px-4 py-1 bg-teal-100 text-teal-700 rounded-full dark:bg-teal-500/10 dark:text-teal-400">
            Contacto
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Hablamos?</h2>
          <p className="text-gray-700 dark:text-gray-300">¿Interesado en trabajar juntos o tienes alguna pregunta?</p>
        </div>

        <div ref={ref} className="grid md:grid-cols-5 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 p-8 bg-gradient-to-br from-teal-500 to-indigo-500 text-white"
          >
            <h3 className="text-xl font-semibold mb-6">Información de contacto</h3>
            <p className="mb-8 opacity-90">
              Completa el formulario y me pondré en contacto contigo lo antes posible.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-white/20">
                  <Mail size={20} />
                </div>
                <span>diegovidarte2022@gmail.com</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-white/20">
                  <Github size={20} />
                </div>
                <span>https://github.com/DiegoVidarte20</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-white/20">
                  <Linkedin size={20} />
                </div>
                <span>linkedin.com/in/tunombre</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3 p-8"
          >

            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Nombre</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Asunto</label>
                <input
                  type="text"
                  name="title"
                  required
                  className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Mensaje</label>
                <textarea
                  rows={5}
                  name="message"
                  required
                  className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-2 px-6 rounded-md text-white bg-gradient-to-r from-teal-500 to-indigo-500 hover:from-teal-600 hover:to-indigo-600"
              >
                Enviar mensaje
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contacto;
