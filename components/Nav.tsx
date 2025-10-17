"use client"
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './Button'
import { Logo } from './Logo'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Características', href: '#caracteristicas' },
  { label: 'Casos de uso', href: '#casos-uso' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'FAQ', href: '#faq' }
]

export function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-neutral-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.4 }}
          >
            <Link href="/" aria-label="Inicio" className="hover:opacity-80 transition-opacity">
              <Logo />
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <a 
                  href={item.href} 
                  className="text-sm font-medium text-neutral-700 hover:text-primary-600 transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300" />
                </a>
              </motion.div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <motion.div 
            className="hidden lg:flex items-center gap-3"
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <a 
              href="tel:0800-123-7433" 
              className="flex items-center gap-2 text-sm text-neutral-700 hover:text-primary-600 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="font-medium">0800-123-SIDE</span>
            </a>
            <Button href="#contacto" className="shadow-md hover:shadow-lg transition-shadow">
              Contactanos
            </Button>
          </motion.div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-700 hover:text-primary-600 transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-neutral-200 bg-white"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-neutral-700 hover:text-primary-600 transition-colors py-2"
                >
                  {item.label}
                </a>
              ))}
              
              <div className="pt-4 border-t border-neutral-200 flex flex-col gap-3">
                <a 
                  href="tel:0800-123-7433" 
                  className="flex items-center gap-2 text-sm text-neutral-700 hover:text-primary-600 transition-colors py-2"
                >
                  <Phone className="h-4 w-4" />
                  <span className="font-medium">0800-123-SIDE (7433)</span>
                </a>
                <Button 
                  href="#contacto" 
                  className="w-full justify-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contactanos
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
