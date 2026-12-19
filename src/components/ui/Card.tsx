import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`rounded-xl border border-navy-700 bg-navy-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-500 ${className}`}>
      {children}
    </div>
  )
}
