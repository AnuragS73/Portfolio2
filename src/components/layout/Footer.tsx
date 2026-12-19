import { Github, Linkedin } from 'lucide-react'
import type { NavItem, PersonalInfo } from '../../types/portfolio'
import { Container } from '../ui/Container'
import { ExternalLink } from '../ui/ExternalLink'

interface FooterProps {
  personal: PersonalInfo
  navigation: NavItem[]
  linkedinUrl: string
  githubUrl: string
}

export function Footer({ personal, navigation, linkedinUrl, githubUrl }: FooterProps) {
  return (
    <footer className="border-t border-navy-700 bg-navy-950">
      <Container className="py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-semibold text-ink-100">{personal.fullName}</p>
            <p className="mt-2 text-sm text-ink-300">
              © {new Date().getFullYear()} {personal.fullName}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-col gap-5 sm:items-end">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-ink-300 transition-colors duration-200 hover:text-accent-400"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex gap-3">
              <ExternalLink
                href={linkedinUrl}
                ariaLabel="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-navy-700 text-ink-300 transition-colors duration-200 hover:border-accent-500 hover:text-accent-400"
              >
                <Linkedin aria-hidden="true" size={20} />
              </ExternalLink>
              <ExternalLink
                href={githubUrl}
                ariaLabel="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-navy-700 text-ink-300 transition-colors duration-200 hover:border-accent-500 hover:text-accent-400"
              >
                <Github aria-hidden="true" size={20} />
              </ExternalLink>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
