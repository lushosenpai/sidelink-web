"use client"
import { motion } from 'framer-motion'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Phone } from 'lucide-react'

export function Hero() {
  return (
    <section id="contenido" aria-label="Hero" className="relative overflow-hidden bg-gradient-to-b from-neutral-50 to-white">
      {/* Partículas flotantes sutiles */}
      <div className="absolute inset-0 overflow-hidden opacity-40 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary-300 rounded-full"
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 1,
            }}
            style={{
              left: `${30 + i * 20}%`,
              top: `${40 + i * 10}%`,
            } as React.CSSProperties}
          />
        ))}
      </div>
      
      <Container className="relative py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            {/* Badge de confianza */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white border border-neutral-200 shadow-sm px-4 py-2 rounded-full text-sm font-medium mb-8"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-neutral-700">Más de 500 empresas ya confían en nosotros</span>
            </motion.div>
            
            {/* Título principal */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-tight mb-6"
            >
              Conectividad empresarial
              <br />
              <span className="bg-gradient-to-r from-secondary-500 via-primary-600 to-primary-700 bg-clip-text text-transparent">
                donde la necesitás
              </span>
            </motion.h1>
            
            {/* Subtítulo */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed mb-10"
            >
              Internet de alta velocidad, videovigilancia IP y soporte técnico profesional.
              <br className="hidden md:block" />
              Todo desde una única plataforma, instalado en <strong className="text-neutral-900">48 horas</strong>.
            </motion.p>
            
            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Button href="https://wa.me/5491112345678" className="text-base px-8 py-4 bg-green-600 hover:bg-green-700 shadow-lg">
                <Phone className="h-5 w-5 mr-2" />
                Hablar por WhatsApp
              </Button>
              <span className="text-neutral-500">o</span>
              <Button href="#contacto" variant="ghost" className="text-base px-8 py-4 border-2 border-neutral-300 hover:border-primary-600 hover:text-primary-600">
                Agendar una demo
              </Button>
            </motion.div>
            
            {/* Features rápidos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-600"
            >
              {['✓ Sin permanencia', '✓ Instalación en 48hs', '✓ Soporte 24/7', '✓ Prueba sin costo'].map((item) => (
                <span key={item} className="flex items-center gap-1">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Hero Image / Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            {/* Card principal con mockup */}
            <div className="relative mx-auto max-w-5xl">
              <div className="relative rounded-2xl border-2 border-neutral-200 bg-white shadow-2xl p-4 md:p-8">
                <div className="aspect-video rounded-xl bg-gradient-to-br from-primary-50 via-white to-secondary-50 border border-neutral-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-2xl mb-4 shadow-xl">
                      <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <p className="text-neutral-400 text-sm">Panel de control en tiempo real</p>
                  </div>
                </div>
              </div>

              {/* Floating metrics */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -left-4 top-1/4 hidden lg:block"
              >
                <div className="bg-white rounded-xl shadow-xl border border-neutral-200 p-4 min-w-[180px]">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-green-600 font-bold text-lg">99%</span>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500">Uptime</p>
                      <p className="text-sm font-semibold text-neutral-900">Garantizado</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="absolute -right-4 top-1/2 hidden lg:block"
              >
                <div className="bg-white rounded-xl shadow-xl border border-neutral-200 p-4 min-w-[180px]">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <span className="text-primary-600 font-bold text-sm">24/7</span>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500">Soporte</p>
                      <p className="text-sm font-semibold text-neutral-900">Siempre activo</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
