import type { Certification, Education } from '../../types/portfolio'
import { Card } from '../ui/Card'
import { Section } from '../ui/Section'

interface EducationCertificationsProps {
  education: Education[]
  certifications: Certification[]
}

export function EducationCertifications({
  education,
  certifications,
}: EducationCertificationsProps) {
  return (
    <Section id="education" eyebrow="Qualifications" title="Education & Certifications">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-4 text-xl font-semibold text-ink-100">Education</h3>
          <div className="space-y-4">
            {education.map((entry) => (
              <Card key={entry.id} className="p-5">
                <p className="text-lg font-semibold text-ink-100">{entry.degree} — {entry.field}</p>
                <p className="mt-2 text-sm text-ink-300">{entry.institution}</p>
                <p className="mt-2 text-sm font-medium text-accent-400">{entry.startYear} – {entry.endYear}</p>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-semibold text-ink-100">Certification</h3>
          <div className="space-y-4">
            {certifications.map((entry) => (
              <Card key={entry.id} className="p-5">
                <p className="text-lg font-semibold text-ink-100">{entry.title}</p>
                <p className="mt-2 text-sm text-ink-300">{entry.issuer}</p>
                <p className="mt-2 text-sm font-medium text-accent-400">{entry.date}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
