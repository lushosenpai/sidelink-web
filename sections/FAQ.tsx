"use client"
import { Container } from '@/components/Container'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: '¿Cuánto tarda la instalación?',
    answer: 'Coordinamos la visita en 48hs hábiles. La instalación en sí toma entre 2 y 4 horas dependiendo de la complejidad. Te dejamos todo funcionando y configurado.'
  },
  {
    question: '¿Hay permanencia mínima?',
    answer: 'No. Podés darte de baja cuando quieras sin penalidades ni costos ocultos. Creemos que la mejor forma de retener clientes es con buen servicio, no con contratos trampa.'
  },
  {
    question: '¿Qué pasa si tengo un problema técnico?',
    answer: 'Llamás al soporte 24/7 y te atiende un técnico en menos de 15 minutos. Si hace falta ir presencialmente, coordinamos la visita el mismo día o siguiente hábil según urgencia.'
  },
  {
    question: '¿Los precios incluyen IVA e instalación?',
    answer: 'Los precios publicados no incluyen IVA (21%). La instalación tiene un costo único que se informa en la cotización. Sin sorpresas ni costos ocultos después.'
  },
  {
    question: '¿Puedo probar el servicio antes de contratar?',
    answer: 'Sí. Podemos hacer una prueba piloto de 15 días en tu empresa para que veas la calidad del servicio. Si no te convence, no hay ningún costo ni compromiso.'
  },
  {
    question: '¿Trabajan en todo el país?',
    answer: 'Actualmente operamos en CABA, GBA y principales ciudades del interior (Córdoba, Rosario, Mendoza). Contactanos para consultar disponibilidad en tu zona.'
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 bg-neutral-50">
      <Container>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900">
              Preguntas frecuentes
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              Todo lo que necesitás saber antes de arrancar
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-neutral-50 transition-colors"
                >
                  <span className="font-semibold text-neutral-900 pr-8">{faq.question}</span>
                  <ChevronDown 
                    className={`h-5 w-5 text-neutral-500 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6 text-neutral-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-neutral-600">
              ¿No encontraste tu respuesta?{' '}
              <a href="#contacto" className="text-primary-600 hover:text-primary-700 font-medium">
                Hablemos directamente →
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
