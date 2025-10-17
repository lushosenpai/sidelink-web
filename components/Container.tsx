import clsx from 'clsx'
import { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{ className?: string }>

// Contenedor centralizado reutilizable
export function Container({ className, children }: Props) {
  return (
    <div className={clsx('container mx-auto px-4', className)}>{children}</div>
  )
}
