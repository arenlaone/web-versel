
'use client'

import { useState, useEffect } from 'react'
import { Bot, Menu, X } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0f0624]/90 backdrop-blur-xl border-b border-white/10 shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a 
            href="#" 
            className="flex items-center space-x-3 group"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative p-2.5 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl">
                <Bot className="h-6 w-6 text-white" />
              </div>
            </div>
            <span className="text-2xl font-bold text-white">
              Arenla<span className="gradient-text">One</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('servicios')}
              className="text-gray-300 hover:text-white transition-colors font-medium"
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('beneficios')}
              className="text-gray-300 hover:text-white transition-colors font-medium"
            >
              Beneficios
            </button>
            <button
              onClick={() => scrollToSection('casos')}
              className="text-gray-300 hover:text-white transition-colors font-medium"
            >
              Casos de Éxito
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="relative px-6 py-2.5 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 btn-glow overflow-hidden group"
            >
              <span className="relative z-10">Estrategia Gratuita</span>
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0f0624]/95 backdrop-blur-xl border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            <button
              onClick={() => scrollToSection('servicios')}
              className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('beneficios')}
              className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
            >
              Beneficios
            </button>
            <button
              onClick={() => scrollToSection('casos')}
              className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
            >
              Casos de Éxito
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="block w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-pink-500/50 transition-all text-center"
            >
              Estrategia Gratuita
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
