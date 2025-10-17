import { Container } from '@/components/Container'
import { Shield, Zap, Clock, Users } from 'lucide-react'

const features = [
  { 
    icon: Shield,
    title: 'Sin letra chica', 
    desc: 'Planes claros, sin costos ocultos. Lo que ves es lo que pagás, sin sorpresas en la factura.',
    color: 'bg-blue-50 text-blue-600'
  },
  { 
    icon: Zap,
    title: 'Instalación rápida', 
    desc: 'Coordinamos en 48hs y llegamos cuando te viene bien. Instalamos, configuramos y te dejamos funcionando.',
    color: 'bg-yellow-50 text-yellow-600'
  },
  { 
    icon: Clock,
    title: 'Soporte 24/7', 
    desc: 'Hablás directo con técnicos, no con un robot. WhatsApp, teléfono o email: vos elegís cómo contactarnos.',
    color: 'bg-green-50 text-green-600'
  },
  { 
    icon: Users,
    title: 'Equipo local', 
    desc: 'Técnicos en Argentina que conocen la realidad de tu negocio y hablan tu mismo idioma.',
    color: 'bg-purple-50 text-purple-600'
  }
]

export function Features() {
  return (
    <section id="caracteristicas" className="py-24 bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900">
            Por qué elegir Sidelink
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Lo que nos diferencia del resto
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div 
              key={f.title} 
              className="group text-center"
            >
              <div className={`inline-flex p-4 rounded-2xl ${f.color} mb-4`}>
                <f.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">{f.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
