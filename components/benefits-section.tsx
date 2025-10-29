
'use client'

import { useEffect } from 'react'
import { Zap, DollarSign, Target, Shield, TrendingUp, GraduationCap } from 'lucide-react'

const benefits = [
  {
    icon: Zap,
    title: 'Implementación Rápida',
    description: 'Soluciones listas en días, no meses. Metodología ágil que garantiza resultados rápidos y efectivos.',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: DollarSign,
    title: 'ROI Comprobado',
    description: 'Nuestros clientes ven retorno de inversión en los primeros 3 meses. Ahorro de hasta 70% en costos operativos.',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Target,
    title: 'Soluciones a Medida',
    description: 'No vendemos plantillas. Cada proyecto es diseñado específicamente para tus necesidades y objetivos únicos.',
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    icon: Shield,
    title: 'Seguridad Garantizada',
    description: 'Cumplimiento total con GDPR y normativas de protección de datos. Encriptación end-to-end en todas las comunicaciones.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: TrendingUp,
    title: 'Escalabilidad Infinita',
    description: 'Nuestras soluciones crecen contigo. Desde startups hasta empresas Fortune 500, tecnología que se adapta.',
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    icon: GraduationCap,
    title: 'Soporte y Capacitación',
    description: 'Equipo dedicado 24/7 y programas de formación continua para que tu equipo aproveche al máximo la tecnología.',
    gradient: 'from-violet-500 to-purple-500'
  }
]

export default function BeneficitsSection() {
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

    const elements = document.querySelectorAll('.benefit-card')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="beneficios" className="relative py-24 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0b2e] to-[#0f0624]"></div>
      
      {/* Decorative shapes */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            ¿Por qué elegir <span className="gradient-text">ArenlaOne</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ventajas competitivas que transformarán tu negocio
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="benefit-card"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-full p-8 rounded-2xl glass-card text-center group hover:bg-white/10 transition-all duration-300">
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}></div>
                
                {/* Icon */}
                <div className="relative inline-flex mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${benefit.gradient}`}>
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-bold text-white mb-4">
                  {benefit.title}
                </h3>
                <p className="relative text-gray-300 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={() => {
              const element = document.getElementById('contacto')
              if (element) element.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 btn-glow"
          >
            Solicitar Consulta Gratuita
          </button>
        </div>
      </div>

      <style jsx>{`
        .benefit-card {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .benefit-card.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  )
}
