import type { Highlight, DomainExpertise, PersonalInfo } from '../../types/portfolio'
import { Card } from '../ui/Card'
import { Section } from '../ui/Section'

interface AboutProps {
  personal: PersonalInfo
}

export function About({ personal }: AboutProps) {
  return (
    <Section id="about" eyebrow="About Me" title="Professional overview">
      <p className="max-w-4xl text-base leading-7 text-ink-300 sm:text-lg">{personal.summary}</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {personal.domainExpertise.map((domain: DomainExpertise) => (
          <Card key={domain.title} className="p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-ink-100">{domain.title}</h3>
            <p className="mt-3 text-sm leading-6 text-ink-300">{domain.description}</p>
          </Card>
        ))}
      </div>

      <div className="mt-10">
        <h3 className="mb-4 text-xl font-semibold text-ink-100">Career highlights</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {personal.highlights.map((highlight: Highlight) => (
            <Card key={`${highlight.label}-${highlight.description}`} className="p-5">
              <p className="text-2xl font-bold text-accent-400">{highlight.label}</p>
              <p className="mt-2 text-sm leading-6 text-ink-300">{highlight.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {personal.currentFocus && (
        <p className="mt-8 border-l-2 border-navy-700 pl-4 text-sm leading-6 text-ink-300">
          {personal.currentFocus}
        </p>
      )}
    </Section>
  )
}
