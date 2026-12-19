import { Download } from 'lucide-react'
import type { PersonalInfo, ResumeConfig } from '../../types/portfolio'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

interface HeroProps {
  personal: PersonalInfo
  resume: ResumeConfig
}

export function Hero({ personal, resume }: HeroProps) {
  return (
    <section id="top" className="flex min-h-[calc(100vh-4rem)] items-center py-16 sm:py-20">
      <Container>
        <div className="max-w-4xl">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-accent-400">{personal.designation}</p>
          </div>
          <h1 className="text-4xl font-bold leading-tight text-ink-100 sm:text-5xl lg:text-6xl">
            {personal.fullName}
          </h1>
          <p className="mt-5 max-w-3xl text-xl font-semibold text-accent-400 sm:text-2xl">
            {personal.tagline}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-7 text-ink-300 sm:text-lg">
            {personal.shortIntro}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-navy-700 bg-navy-700 sm:grid-cols-4">
            {personal.heroStats.map((stat) => (
              <div key={stat.label} className="bg-navy-800 px-4 py-5">
                <dt className="text-sm text-ink-300">{stat.label}</dt>
                <dd className="mt-1 text-2xl font-bold text-ink-100">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">View Projects</Button>
            <Button href="#contact" variant="secondary">Contact Me</Button>
            {resume.enabled && (
              <Button href={resume.path} download={resume.fileName} variant="secondary">
                <Download aria-hidden="true" size={18} className="mr-2" />
                Download CV
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
