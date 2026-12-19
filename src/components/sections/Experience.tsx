import type { Experience as ExperienceType } from '../../types/portfolio'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Section } from '../ui/Section'

interface ExperienceProps {
  experience: ExperienceType[]
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <Section id="experience" eyebrow="Career" title="Professional experience">
      <div className="relative border-l border-navy-700 pl-5 sm:pl-8">
        {experience.map((item) => (
          <article key={item.id} className="relative pb-8 last:pb-0">
            <span className="absolute -left-[29px] top-6 h-3 w-3 rounded-full border-2 border-navy-900 bg-accent-500 sm:-left-[37px]" />
            <Card className="p-5 sm:p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-ink-100">{item.role}</h3>
                  {item.roleNote && <p className="mt-1 text-sm text-accent-400">{item.roleNote}</p>}
                  <p className="mt-2 font-medium text-ink-300">{item.company}</p>
                  <p className="mt-1 text-sm text-ink-300">{item.location}</p>
                </div>
                <p className="shrink-0 text-sm font-medium text-ink-300">
                  {item.startDate} – {item.endDate}
                </p>
              </div>

              <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-ink-100">Responsibilities</h4>
              <ul className="mt-3 space-y-2">
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="flex gap-3 text-sm leading-6 text-ink-300">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-ink-100">Achievements</h4>
              <div className="mt-3 space-y-3">
                {item.achievements.map((achievement) => (
                  <div key={achievement.text} className="rounded-lg border border-navy-700 bg-navy-900/50 p-4">
                    <p className="text-sm leading-6 text-ink-300">{achievement.text}</p>
                    {achievement.metric && (
                      <Badge className="mt-3 bg-navy-700 text-accent-400">{achievement.metric}</Badge>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </article>
        ))}
      </div>
    </Section>
  )
}
