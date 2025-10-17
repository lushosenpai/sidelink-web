"use client"
import { Container } from '@/components/Container'
import { FadeInWhenVisible } from '@/components/FadeInWhenVisible'
import { Wifi, Video, Headphones, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const items = [
  { 
    icon: Wifi, 
    title: 'Internet empresarial', 
    desc: 'Conectividad de alta velocidad con IP fija y uptime garantizado. Olvidate de las caídas y trabajá con confianza.',
    features: ['IP fija dedicada', 'Desde 100 Mbps simétricos', 'SLA del 99.9%', 'Sin throttling'],
    color: 'primary',
    gradient: 'from-primary-500 to-primary-600'
  },
  { 
    icon: Video, 
    title: 'Videovigilancia IP', 
    desc: 'Cámaras inteligentes, grabación en la nube y acceso desde cualquier lugar. Vigilá tu negocio desde tu celular.',
    features: ['Cámaras Full HD/4K', 'Almacenamiento en la nube', 'App móvil incluida', 'Detección de movimiento'],
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600'
  },
  { 
    icon: Headphones, 
    title: 'Soporte IT profesional', 
    desc: 'Técnicos que hablan tu idioma y resuelven rápido. Sin vueltas, sin esperas eternas, sin tecnicismos innecesarios.',
    features: ['Atención 24/7', 'Tiempo de respuesta <15min', 'Soporte remoto y presencial', 'Sin costos ocultos'],
    color: 'green',
    gradient: 'from-secondary-500 to-secondary-600'
  }
]

const colorMap: Record<string, string> = {
  primary: 'text-primary-600 bg-primary-50',
  blue: 'text-blue-600 bg-blue-50',
  green: 'text-secondary-600 bg-secondary-50'
}

export function Services() {
  return (
    <section id="servicios" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-50 via-white to-white opacity-50" />
      
      <Container className="relative z-10">
        <FadeInWhenVisible>
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-neutral-900">
                Todo lo que necesitás para estar conectado
              </h2>
              <p className="mt-4 text-lg text-neutral-600">
                Servicios pensados para empresas que no pueden permitirse tiempo de inactividad.
              </p>
            </motion.div>
          </div>
        </FadeInWhenVisible>
        
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {items.map(({ icon: Icon, title, desc, features, color, gradient }, index) => (
            <FadeInWhenVisible key={title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group relative rounded-2xl border-2 border-neutral-200 bg-white p-8 hover:border-primary-300 hover:shadow-2xl transition-all duration-300 h-full"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
                
                {/* Icono con efecto de rotación */}
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex p-3 rounded-xl ${colorMap[color]} relative z-10`}
                >
                  <Icon className="h-8 w-8" />
                </motion.div>
                
                {/* Título y descripción */}
                <h3 className="mt-6 text-2xl font-semibold text-neutral-900 relative z-10">{title}</h3>
                <p className="mt-3 text-neutral-600 leading-relaxed relative z-10">{desc}</p>
                
                {/* Lista de features */}
                <ul className="mt-6 space-y-2 relative z-10">
                  {features.map((feature, i) => (
                    <motion.li 
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-2 text-sm text-neutral-700"
                    >
                      <ArrowRight className="h-4 w-4 text-primary-600 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                
                {/* CTA individual con efecto ripple */}
                <motion.a 
                  href="#contacto"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 inline-flex items-center text-primary-600 hover:text-primary-700 font-medium relative z-10"
                >
                  Consultar planes
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </motion.a>
              </motion.div>
            </FadeInWhenVisible>
          ))}
        </div>
      </Container>
    </section>
  )
}
