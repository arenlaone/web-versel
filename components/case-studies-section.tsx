
'use client'

import { useEffect } from 'react'
import { ArrowUpRight, TrendingUp, Users, DollarSign } from 'lucide-react'
import Image from 'next/image'

const caseStudies = [
  {
    industry: 'E-commerce',
    company: 'TechStyle Fashion',
    logo: 'https://simicart.com/wp-content/uploads/eCommerce-logo.jpg',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    challenge: 'Gestión manual de inventario y atención al cliente 24/7',
    solution: 'Implementamos chatbots IA para soporte y automatización de inventario',
    results: [
      { icon: TrendingUp, label: 'Ventas', value: '+150%' },
      { icon: Users, label: 'Satisfacción cliente', value: '95%' },
      { icon: DollarSign, label: 'ROI', value: '+300%' }
    ],
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    industry: 'Servicios Profesionales',
    company: 'LegalTech Solutions',
    logo: 'https://i.pinimg.com/736x/47/89/c5/4789c57cb9c95ece6a97ab40d58c0e20.jpg',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=600&fit=crop',
    challenge: 'Procesamiento lento de documentos y comunicación con clientes',
    solution: 'Sistema de automatización de documentos y CRM inteligente',
    results: [
      { icon: TrendingUp, label: 'Eficiencia', value: '+200%' },
      { icon: Users, label: 'Clientes atendidos', value: '+180%' },
      { icon: DollarSign, label: 'Reducción costos', value: '60%' }
    ],
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    industry: 'Restaurantes & Hospitalidad',
    company: 'GourmetChain',
    logo: 'https://i.pinimg.com/236x/49/7e/0d/497e0de8271fcdb949654b0e3a2739bd.jpg',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
    challenge: 'Reservaciones caóticas y gestión de redes sociales inconsistente',
    solution: 'Automatización de reservas y calendario de contenido social',
    results: [
      { icon: TrendingUp, label: 'Reservas online', value: '+120%' },
      { icon: Users, label: 'Engagement redes', value: '+250%' },
      { icon: DollarSign, label: 'Ingresos', value: '+85%' }
    ],
    gradient: 'from-blue-500 to-cyan-500'
  }
]

export default function CaseStudiesSection() {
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

    const elements = document.querySelectorAll('.case-card')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="casos" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0624] via-[#1a0b2e] to-[#0f0624]"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-40 right-20 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Casos de <span className="gradient-text">Éxito</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Descubre cómo hemos transformado negocios con nuestras soluciones de automatización e IA
          </p>
        </div>

        {/* Case studies */}
        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="case-card"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="relative rounded-3xl glass-card overflow-hidden group hover:bg-white/10 transition-all duration-300">
                {/* Gradient border effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="relative grid md:grid-cols-2 gap-8 p-8 md:p-12">
                  {/* Left: Image */}
                  <div className="relative aspect-video md:aspect-square rounded-2xl overflow-hidden bg-gray-900/50">
                    <Image
                      src={study.image}
                      alt={study.company}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    
                    {/* Industry badge */}
                    <div className="absolute top-6 left-6">
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${study.gradient}`}>
                        {study.industry}
                      </span>
                    </div>
                  </div>

                  {/* Right: Content */}
                  <div className="flex flex-col justify-center space-y-6">
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2">{study.company}</h3>
                      <div className={`w-20 h-1 bg-gradient-to-r ${study.gradient} rounded-full`}></div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-pink-400 font-semibold mb-2">Desafío</h4>
                        <p className="text-gray-300">{study.challenge}</p>
                      </div>

                      <div>
                        <h4 className="text-purple-400 font-semibold mb-2">Solución</h4>
                        <p className="text-gray-300">{study.solution}</p>
                      </div>
                    </div>

                    {/* Results */}
                    <div className="grid grid-cols-3 gap-4 pt-4">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="text-center">
                          <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${study.gradient} mb-2`}>
                            <result.icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="text-2xl font-bold gradient-text">{result.value}</div>
                          <div className="text-xs text-gray-400 mt-1">{result.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Learn more link */}
                    <button
                      onClick={() => {
                        const element = document.getElementById('contacto')
                        if (element) element.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="inline-flex items-center gap-2 text-pink-400 font-semibold hover:gap-4 transition-all duration-300"
                    >
                      <span>Ver cómo podemos ayudarte</span>
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-300 text-lg mb-6">¿Listo para obtener resultados similares?</p>
          <button
            onClick={() => {
              const element = document.getElementById('contacto')
              if (element) element.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 btn-glow"
          >
            Comienza tu transformación
          </button>
        </div>
      </div>

      <style jsx>{`
        .case-card {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .case-card.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  )
}
