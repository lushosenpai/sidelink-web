import Link from 'next/link'
import { Container } from '@/components/Container'
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <Container>
        <div className="py-16 grid md:grid-cols-4 gap-12">
          {/* Columna 1: Branding */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Sidelink</h3>
            <p className="text-sm text-neutral-600 leading-relaxed mb-6">
              Tecnología empresarial que funciona. Internet, videovigilancia y soporte IT para tu negocio.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-neutral-200 hover:bg-primary-600 hover:text-white rounded-full flex items-center justify-center transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-neutral-200 hover:bg-primary-600 hover:text-white rounded-full flex items-center justify-center transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-neutral-200 hover:bg-primary-600 hover:text-white rounded-full flex items-center justify-center transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Columna 2: Servicios */}
          <div>
            <h4 className="font-semibold text-neutral-900 mb-4">Servicios</h4>
            <ul className="space-y-3 text-sm text-neutral-600">
              <li><a href="#servicios" className="hover:text-primary-600 transition-colors">Internet empresarial</a></li>
              <li><a href="#servicios" className="hover:text-primary-600 transition-colors">Videovigilancia IP</a></li>
              <li><a href="#servicios" className="hover:text-primary-600 transition-colors">Soporte IT</a></li>
              <li><a href="#servicios" className="hover:text-primary-600 transition-colors">Redes corporativas</a></li>
            </ul>
          </div>

          {/* Columna 3: Empresa */}
          <div>
            <h4 className="font-semibold text-neutral-900 mb-4">Empresa</h4>
            <ul className="space-y-3 text-sm text-neutral-600">
              <li><a href="#" className="hover:text-primary-600 transition-colors">Nosotros</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Casos de éxito</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Blog</a></li>
              <li><a href="#contacto" className="hover:text-primary-600 transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h4 className="font-semibold text-neutral-900 mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-neutral-600">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-primary-600 flex-shrink-0" />
                <span>0800-123-SIDE (7433)</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-primary-600 flex-shrink-0" />
                <a href="mailto:hola@sidelink.ar" className="hover:text-primary-600">hola@sidelink.ar</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-primary-600 flex-shrink-0" />
                <span>Buenos Aires, Argentina</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-200 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-neutral-600">
              © {new Date().getFullYear()} Sidelink. Todos los derechos reservados.
            </p>
            <nav className="flex items-center gap-6 text-sm text-neutral-600">
              <a href="#" className="hover:text-primary-600 transition-colors">Términos y condiciones</a>
              <a href="#" className="hover:text-primary-600 transition-colors">Privacidad</a>
              <a href="#" className="hover:text-primary-600 transition-colors">Legales</a>
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  )
}
