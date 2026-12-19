import type { ReactNode } from 'react'
import { Container } from './Container'

interface SectionProps {
  id: string
  eyebrow?: string
  title: string
  children: ReactNode
  className?: string
}

export function Section({ id, eyebrow, title, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 ${className}`}>
      <Container>
        {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent-400">{eyebrow}</p>}
        <h2 className="mb-8 text-3xl font-semibold text-ink-100 lg:text-4xl">{title}</h2>
        {children}
      </Container>
    </section>
  )
}
