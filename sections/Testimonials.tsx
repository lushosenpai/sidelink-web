import { Container } from '@/components/Container'
import Image from 'next/image'

const testimonials = [
  {
    name: 'María González',
    role: 'Dueña de Café Central',
    company: 'Café Central',
    content: 'Desde que instalamos el internet de Sidelink, no tuvimos ni una sola caída. El sistema de pedidos funciona perfecto y las cámaras me dejan controlar todo desde casa.',
    rating: 5,
    avatar: '/avatars/maria.jpg' // placeholder
  },
  {
    name: 'Carlos Martínez',
    role: 'Gerente IT',
    company: 'TechSolutions SA',
    content: 'El soporte es increíble. Llamás y te atiende un técnico de verdad, no un robot. En 10 minutos ya tenés solución. Eso no tiene precio.',
    rating: 5,
    avatar: '/avatars/carlos.jpg'
  },
  {
    name: 'Laura Fernández',
    role: 'Administradora',
    company: 'Country Las Lomas',
    content: 'Implementaron toda la red del barrio en tiempo récord. 150 lotes con fibra óptica y videovigilancia funcionando impecable. Muy profesionales.',
    rating: 5,
    avatar: '/avatars/laura.jpg'
  }
]

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900">
            Qué dicen nuestros clientes
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Más de 500 empresas confían en nosotros día a día
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.name}
              className="relative bg-neutral-50 rounded-2xl border border-neutral-200 p-8 hover:shadow-lg transition-shadow"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <p className="text-neutral-700 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center text-primary-700 font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-neutral-900">{testimonial.name}</div>
                  <div className="text-sm text-neutral-600">{testimonial.role}</div>
                  <div className="text-xs text-neutral-500">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badge */}
        <div className="mt-12 text-center">
          <p className="text-sm text-neutral-500">
            ⭐ Calificación promedio: <strong className="text-neutral-900">4.9/5</strong> basada en 200+ reseñas verificadas
          </p>
        </div>
      </Container>
    </section>
  )
}
