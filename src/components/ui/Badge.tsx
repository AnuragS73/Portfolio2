import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  className?: string
}

export function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex rounded-full bg-navy-700 px-3 py-1 text-xs font-medium text-ink-100 ${className}`}>
      {children}
    </span>
  )
}
