import { useState } from 'react'
import Card from './Card.jsx'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Barra de navegación */}
      <nav className="bg-cyan-700 px-4 py-2 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <span className="text-cyan-300 text-2xl font-bold">InmoCortes</span>

          {/* Menú central (oculto en móvil, visible en md+) */}
          <ul className="hidden md:flex flex-1 justify-center space-x-10">
            <li>
              <a
                href="#"
                className="text-white text-lg hover:text-gray-300 transition"
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white text-lg hover:text-gray-300 transition"
              >
                Servicios
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white text-lg hover:text-gray-300 transition"
              >
                Contacto
              </a>
            </li>
          </ul>
          {/* Icono menú hamburguesa (visible solo en móvil) */}
          <button
            className="md:hidden text-white text-3xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
        {/* Menú desplegable móvil */}
        {menuOpen && (
          <ul className="md:hidden bg-cyan-800/95 px-6 py-6 space-y-6 rounded-b-2xl shadow-xl animate-fade-in border-t-4 border-cyan-400">
            <li>
              <a
                href="#"
                className="block text-white text-xl font-semibold hover:text-cyan-200 transition"
                onClick={() => setMenuOpen(false)}
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block text-white text-xl font-semibold hover:text-cyan-200 transition"
                onClick={() => setMenuOpen(false)}
              >
                Servicios
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block text-white text-xl font-semibold hover:text-cyan-200 transition"
                onClick={() => setMenuOpen(false)}
              >
                Contacto
              </a>
            </li>
          </ul>
        )}
      </nav>
      {/* Contenido principal */}
      <main className="max-w-4xl mx-auto mt-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Hola Bienvenido a Mi App YOSMAN
        </h1>
        <p className="text-2xl text-gray-600 mb-12">
          Aquí iniciara tu contenido principal.
        </p>
        {/* Puedes agregar aquí tu formulario o el componente Card si lo deseas */}
        {/* <form>...</form> */}
        {/* <Card /> */}
      </main>
    </div>
  )
}
