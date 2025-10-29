
'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function HeroSection() {
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('.fade-in')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById('contacto')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToServices = () => {
    const element = document.getElementById('servicios')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Animated background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0624] via-[#1a0b2e] to-[#0f0624]"></div>
      
      {/* Animated orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Centered content */}
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="fade-in inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-600/20 border border-pink-500/30 rounded-full text-sm text-pink-300 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            <span>Automatización Inteligente para tu Negocio</span>
          </div>

          {/* Main heading */}
          <h1 className="fade-in text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-white">Automatiza tu negocio con </span>
            <span className="gradient-text">Inteligencia Artificial</span>
          </h1>

          {/* Subheading */}
          <p className="fade-in text-xl text-gray-300 max-w-3xl mx-auto">
            Transforma tus procesos, optimiza tus redes sociales y multiplica tu productividad con soluciones de automatización inteligente diseñadas para el futuro
          </p>

          {/* CTA Buttons */}
          <div className="fade-in flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button
              onClick={scrollToContact}
              className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 btn-glow flex items-center justify-center gap-2"
            >
              <span>Solicitar Demo Gratuita</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={scrollToServices}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              Ver nuestros servicios
            </button>
          </div>

          {/* Trust badge */}
          <div className="fade-in flex items-center gap-3 justify-center pt-6">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-pink-500">
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop"
                alt="Equipo ArenlaOne"
                fill
                className="object-cover"
              />
            </div>
            <div className="text-left">
              <p className="text-white font-medium">Consulta gratuita disponible</p>
              <p className="text-gray-400 text-sm">Sin obligación ni compromisos</p>
            </div>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="fade-in grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
            <div className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-pink-500/50 transition-all duration-300">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">500+</div>
              <div className="text-gray-300 text-sm">Procesos Automatizados</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">95%</div>
              <div className="text-gray-300 text-sm">Reducción de Tiempo</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">24/7</div>
              <div className="text-gray-300 text-sm">Disponibilidad Total</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-auto" viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 50L60 45C120 40 240 30 360 28C480 26 600 32 720 38C840 44 960 50 1080 48C1200 46 1320 36 1380 31L1440 26V100H1380C1320 100 1200 100 1080 100C960 100 840 100 720 100C600 100 480 100 360 100C240 100 120 100 60 100H0V50Z" fill="url(#wave-gradient)" fillOpacity="0.1"/>
          <defs>
            <linearGradient id="wave-gradient" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0%" stopColor="#ec4899"/>
              <stop offset="100%" stopColor="#8b5cf6"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <style jsx>{`
        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .fade-in.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        
        .fade-in:nth-child(1) { transition-delay: 0.1s; }
        .fade-in:nth-child(2) { transition-delay: 0.2s; }
        .fade-in:nth-child(3) { transition-delay: 0.3s; }
        .fade-in:nth-child(4) { transition-delay: 0.4s; }
        .fade-in:nth-child(5) { transition-delay: 0.5s; }
        .fade-in:nth-child(6) { transition-delay: 0.6s; }
      `}</style>
    </section>
  )
}
