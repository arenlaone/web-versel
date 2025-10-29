
'use client'

import { useEffect } from 'react'
import { Bot, Share2, BarChart3, Lightbulb, Zap, Link2 } from 'lucide-react'
import Image from 'next/image'

const services = [
  {
    icon: Share2,
    title: 'Automatización de Redes Sociales',
    description: 'Programa publicaciones, responde automáticamente a mensajes y gestiona múltiples plataformas desde un solo lugar. Aumenta tu presencia online sin esfuerzo.',
    features: [
      'Publicación automática multicanal',
      'Respuestas inteligentes con IA',
      'Análisis de engagement en tiempo real'
    ],
    image: 'https://cdn.abacus.ai/images/b17345aa-f6cd-48bd-9f18-249d2c967f39.png',
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    icon: Bot,
    title: 'Chatbots Inteligentes',
    description: 'Atiende a tus clientes 24/7 con chatbots potenciados por IA que entienden contexto, resuelven consultas y califican leads automáticamente.',
    features: [
      'Procesamiento de lenguaje natural',
      'Integración con CRM',
      'Aprendizaje continuo'
    ],
    image: 'https://thumbs.dreamstime.com/b/chat-bot-interface-showing-conversation-artificial-intelligence-modern-smartphone-application-displaying-chatbot-335471166.jpg',
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    icon: BarChart3,
    title: 'Análisis de Datos Automatizado',
    description: 'Convierte datos complejos en insights accionables con dashboards inteligentes que se actualizan en tiempo real y generan reportes automáticos.',
    features: [
      'Dashboards personalizados',
      'Reportes automáticos',
      'Predicciones con IA'
    ],
    image: 'https://www.geckoboard.com/uploads/web-launch-dashboard-1.png',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Lightbulb,
    title: 'Gestión de Contenido IA',
    description: 'Genera contenido de alta calidad, optimizado para SEO y adaptado a tu audiencia. Desde textos hasta imágenes, todo automatizado con inteligencia artificial.',
    features: [
      'Generación de contenido',
      'Optimización SEO',
      'Calendario editorial automatizado'
    ],
    image: 'https://cdn.abacus.ai/images/688b906c-3f04-4442-be5c-8e1a03a6f5f8.png',
    gradient: 'from-amber-500 to-orange-500'
  },
  {
    icon: Zap,
    title: 'Automatización de Procesos',
    description: 'Elimina tareas repetitivas automatizando workflows completos. Desde gestión de emails hasta procesamiento de documentos y facturación.',
    features: [
      'Workflows personalizados',
      'Integración con herramientas existentes',
      'Automatización de tareas administrativas'
    ],
    image: 'https://www.shutterstock.com/image-vector/computer-screen-displaying-interconnected-gears-260nw-2685350689.jpg',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Link2,
    title: 'Integración de APIs',
    description: 'Conecta todas tus herramientas y plataformas en un ecosistema unificado. Sincronización de datos en tiempo real entre sistemas.',
    features: [
      'Conexión con +1000 apps',
      'Sincronización bidireccional',
      'APIs personalizadas'
    ],
    image: 'https://thumbs.dreamstime.com/b/dmaic-define-measure-analyze-improve-control-refers-to-data-driven-improvement-cycle-used-improving-optimizing-286599625.jpg',
    gradient: 'from-violet-500 to-purple-500'
  }
]

export default function ServicesSection() {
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

    const elements = document.querySelectorAll('.service-card')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleServiceClick = (service: typeof services[0]) => {
    // Trigger custom event with service data
    const event = new CustomEvent('serviceSelected', { 
      detail: { 
        service: service.title,
        message: `Hola, estoy interesado en su servicio de ${service.title}. Me gustaría obtener más información sobre cómo puede ayudar a mi negocio con: ${service.description}`
      } 
    })
    window.dispatchEvent(event)
    
    // Scroll to contact section
    const element = document.getElementById('contacto')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="servicios" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0624] via-[#1a0b2e] to-[#0f0624]"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Nuestros <span className="gradient-text">Servicios</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluciones integrales de automatización e inteligencia artificial diseñadas para impulsar el crecimiento de tu empresa
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group cursor-pointer"
              style={{ transitionDelay: `${index * 0.1}s` }}
              onClick={() => handleServiceClick(service)}
            >
              <div className="relative h-full p-8 rounded-2xl glass-card hover:bg-white/10 transition-all duration-300 overflow-hidden">
                {/* Gradient border effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}></div>
                
                {/* Image */}
                <div className="relative w-full aspect-video mb-6 rounded-xl overflow-hidden bg-gray-900/50">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                {/* Icon */}
                <div className="relative mb-4">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.gradient}`}>
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="relative text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                  {service.title}
                </h3>
                <p className="relative text-gray-300 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="relative space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-400 text-sm flex items-start">
                      <span className="text-pink-400 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover arrow */}
                <div className="relative mt-6 flex items-center text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-semibold">Más información</span>
                  <svg className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button
            onClick={() => {
              const element = document.getElementById('contacto')
              if (element) element.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 btn-glow"
          >
            Solicitar Demo Gratuita
          </button>
        </div>
      </div>

      <style jsx>{`
        .service-card {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .service-card.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  )
}
