"use client"
import { Container } from '@/components/Container'
import { Button } from '@/components/Button'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function CTA() {
  return (
    <section id="contacto" className="py-24 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-secondary-500 rounded-full blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-secondary-400 rounded-full blur-3xl opacity-20"
        />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 p-10 md:p-16 text-white shadow-2xl"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-secondary-500/20 text-secondary-300 px-4 py-2 rounded-full text-sm font-medium mb-4"
              >
                <Sparkles className="h-4 w-4" />
                Asesoramiento sin cargo
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-3xl md:text-4xl font-bold mb-4"
              >
                Hacé crecer tu negocio con tecnología que funciona
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-lg text-primary-100"
              >
                Charlemos 15 minutos y te armamos una propuesta a medida. Sin compromiso, sin vueltas.
              </motion.p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              <Button 
                variant="ghost" 
                className="bg-white text-primary-700 hover:bg-primary-50 hover:scale-110 transition-all whitespace-nowrap px-8 py-4 text-base font-semibold shadow-xl"
              >
                Quiero una propuesta
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
