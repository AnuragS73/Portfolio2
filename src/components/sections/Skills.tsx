import type { SkillCategory } from '../../types/portfolio'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Section } from '../ui/Section'

interface SkillsProps {
  skills: SkillCategory[]
}

export function Skills({ skills }: SkillsProps) {
  return (
    <Section id="skills" eyebrow="Technical expertise" title="Skills">
      <div className="grid gap-4 lg:grid-cols-2">
        {skills.map((category) => (
          <Card
            key={category.id}
            className={`p-5 sm:p-6 ${category.id === 'emerging-technologies' ? 'border-accent-500/50' : ''}`}
          >
            <h3 className="text-lg font-semibold text-ink-100">{category.title}</h3>
            {category.description && (
              <p className="mt-2 text-xs font-medium text-accent-400">{category.description}</p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
