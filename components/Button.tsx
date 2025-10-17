"use client"
import clsx from 'clsx'
import Link from 'next/link'
import { motion } from 'framer-motion'

type Props = {
  href?: string
  children: React.ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  onClick?: () => void
}

export function Button({ href, children, variant = 'primary', className, onClick }: Props) {
  const classes = clsx(
    'inline-flex items-center justify-center rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 relative overflow-hidden',
    variant === 'primary' && 'bg-primary-600 hover:bg-primary-700 text-white focus-visible:ring-primary-400 shadow-md hover:shadow-lg',
    variant === 'ghost' && 'bg-transparent hover:bg-neutral-100 text-neutral-900 focus-visible:ring-neutral-300',
    'px-4 py-2',
    className
  )
  
  const MotionComponent = motion.create(href && (href.startsWith('#') || /^https?:\/\//.test(href)) ? 'a' : href ? Link : 'button')
  
  return (
    <MotionComponent
      className={classes}
      href={href as any}
      onClick={onClick}
      type={!href ? "button" : undefined}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
      {/* Ripple effect on hover */}
      <motion.span
        className="absolute inset-0 bg-white opacity-0"
        whileHover={{ opacity: [0, 0.1, 0] }}
        transition={{ duration: 0.6 }}
      />
    </MotionComponent>
  )
}
