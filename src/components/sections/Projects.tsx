import { ExternalLink as ExternalLinkIcon, Github } from 'lucide-react'
import type { Project } from '../../types/portfolio'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { ExternalLink } from '../ui/ExternalLink'
import { Section } from '../ui/Section'

interface ProjectsProps {
  projects: Project[]
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projects" eyebrow="Selected work" title="Featured projects">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.id} className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-accent-400">{project.category}</p>
                <h3 className="mt-2 text-xl font-semibold text-ink-100">{project.title}</h3>
              </div>
              <Badge>{project.type === 'personal' ? 'Personal project' : 'Professional case study'}</Badge>
            </div>

            {project.type === 'professional' && (
              <p className="mt-4 text-xs font-semibold text-ink-300">Client details confidential.</p>
            )}

            <dl className="mt-5 space-y-5">
              <div>
                <dt className="text-sm font-semibold text-ink-100">Business Problem</dt>
                <dd className="mt-2 text-sm leading-6 text-ink-300">{project.businessProblem}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-100">Solution</dt>
                <dd className="mt-2 text-sm leading-6 text-ink-300">{project.solution}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-100">Business Impact</dt>
                <dd className="mt-2 text-sm leading-6 text-ink-300">{project.businessImpact}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-sm font-semibold text-ink-100">Achievements</p>
              <ul className="mt-3 space-y-2">
                {project.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-3 text-sm leading-6 text-ink-300">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((technology) => (
                <Badge key={technology}>{technology}</Badge>
              ))}
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                {project.githubUrl && (
                  <ExternalLink
                    href={project.githubUrl}
                    className="inline-flex min-h-11 items-center rounded-lg border border-accent-500 px-4 py-2 text-sm font-semibold text-accent-400 transition-colors duration-200 hover:border-accent-400 hover:text-ink-100"
                  >
                    <Github aria-hidden="true" size={18} className="mr-2" />
                    GitHub
                  </ExternalLink>
                )}
                {project.liveUrl && (
                  <ExternalLink
                    href={project.liveUrl}
                    className="inline-flex min-h-11 items-center rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-400"
                  >
                    <ExternalLinkIcon aria-hidden="true" size={18} className="mr-2" />
                    Live App
                  </ExternalLink>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  )
}
