
'use client'

import { useState, useEffect } from 'react'
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  // Listen for service selection events
  useEffect(() => {
    const handleServiceSelected = (event: CustomEvent) => {
      const { message } = event.detail
      setFormData(prev => ({
        ...prev,
        message: message
      }))
    }

    window.addEventListener('serviceSelected', handleServiceSelected as EventListener)
    
    return () => {
      window.removeEventListener('serviceSelected', handleServiceSelected as EventListener)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Open Gmail compose
    const subject = encodeURIComponent(`Consulta de ${formData.name} - ${formData.company}`)
    const body = encodeURIComponent(
      `Nombre: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Empresa: ${formData.company}\n\n` +
      `Mensaje:\n${formData.message}`
    )
    
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=contacto@arenlaone.com&su=${subject}&body=${body}`
    window.open(gmailUrl, '_blank')
    
    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' })
    setStatus('success')
    
    setTimeout(() => setStatus('idle'), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contacto" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0b2e] to-[#0f0624]"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                ¿Listo para <span className="gradient-text">transformar</span> tu negocio?
              </h2>
              <p className="text-xl text-gray-300">
                Reserva una llamada gratuita de estrategia con nuestro equipo. Sin obligación ni compromisos.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Consulta personalizada</h4>
                  <p className="text-gray-400">Analizamos tu negocio y creamos una estrategia a medida</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Plan de acción claro</h4>
                  <p className="text-gray-400">Te mostramos exactamente cómo podemos ayudarte a crecer</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Sin compromiso</h4>
                  <p className="text-gray-400">Es completamente gratis y sin obligación de contratar</p>
                </div>
              </div>
            </div>

            {/* Contact info */}
            <div className="pt-8 space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="h-5 w-5 text-pink-400" />
                <span>contacto@arenlaone.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MessageSquare className="h-5 w-5 text-purple-400" />
                <span>Respuesta en menos de 24 horas</span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="relative">
            <div className="relative p-8 md:p-10 rounded-3xl glass-card">
              {/* Gradient glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-600/10 rounded-3xl blur-xl"></div>
              
              <form onSubmit={handleSubmit} className="relative space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20 transition-all"
                    placeholder="Juan Pérez"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20 transition-all"
                    placeholder="juan@empresa.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20 transition-all"
                    placeholder="Tu Empresa SaaS"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Cuéntanos sobre tu proyecto
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20 transition-all resize-none"
                    placeholder="Cuéntanos qué necesitas y cómo podemos ayudarte..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 btn-glow flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'success' ? (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      <span>¡Mensaje enviado!</span>
                    </>
                  ) : (
                    <>
                      <span>Reserva tu llamada gratuita</span>
                      <Send className="h-5 w-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
