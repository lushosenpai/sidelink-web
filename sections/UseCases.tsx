import { Container } from '@/components/Container'
import { Store, Building2, Home, Smartphone } from 'lucide-react'

const useCases = [
  {
    icon: Store,
    title: 'Retail y comercios',
    description: 'Internet estable para tu sistema de ventas y cámaras para proteger tu local.',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  },
  {
    icon: Building2,
    title: 'Oficinas corporativas',
    description: 'Conectividad empresarial de alta velocidad para equipos remotos y presenciales.',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    icon: Home,
    title: 'Condominios y countries',
    description: 'Soluciones de red y videovigilancia para comunidades y barrios privados.',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    icon: Smartphone,
    title: 'Startups tech',
    description: 'Infraestructura confiable para equipos de desarrollo y operaciones 24/7.',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600'
  }
]

export function UseCases() {
  return (
    <section id="casos-uso" className="py-24 bg-neutral-50">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900">
            ¿Para quién trabajamos?
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Soluciones adaptadas a cada tipo de negocio
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase) => (
            <div 
              key={useCase.title}
              className="group relative bg-white rounded-2xl border border-neutral-200 p-6 hover:shadow-lg hover:border-primary-300 transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-xl ${useCase.bgColor}`}>
                <useCase.icon className={`h-6 w-6 ${useCase.iconColor}`} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900">{useCase.title}</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{useCase.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
