import { Github, Globe, Linkedin, Mail } from 'lucide-react'
import type { ContactLink, ResumeConfig } from '../../types/portfolio'
import { Card } from '../ui/Card'
import { ExternalLink } from '../ui/ExternalLink'
import { Section } from '../ui/Section'

interface ContactProps {
  contacts: ContactLink[]
  showEmailPublicly: boolean
  resume: ResumeConfig
}

const iconByType = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  portfolio: Globe,
}

export function Contact({ contacts, showEmailPublicly, resume }: ContactProps) {
  const visibleContacts = contacts.filter(
    (contact) => contact.type !== 'email' || showEmailPublicly,
  )

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's work together"
    >
      <p className="max-w-2xl text-base leading-7 text-ink-300">
        Connect with me to discuss analytics, business intelligence, data modelling or collaboration opportunities.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visibleContacts.map((contact) => {
          const Icon = iconByType[contact.type]
          const isExternal = contact.type !== 'email'
          const content = (
            <>
              <Icon aria-hidden="true" size={22} className="text-accent-400" />
              <div className="mt-4">
                <p className="text-sm font-semibold text-ink-100">{contact.label}</p>
                <p className="mt-1 break-all text-sm text-ink-300">{contact.displayValue}</p>
              </div>
            </>
          )

          return (
            <Card key={contact.type} className="p-5">
              {isExternal ? (
                <ExternalLink
                  href={contact.url}
                  className="flex h-full flex-col text-ink-100"
                >
                  {content}
                </ExternalLink>
              ) : (
                <a href={contact.url} className="flex h-full flex-col text-ink-100">
                  {content}
                </a>
              )}
            </Card>
          )
        })}
      </div>

      {resume.enabled && (
        <a
          href={resume.path}
          download={resume.fileName}
          className="mt-8 inline-flex min-h-11 items-center rounded-lg border border-accent-500 px-5 py-3 text-sm font-semibold text-accent-400 transition-colors duration-200 hover:border-accent-400 hover:text-ink-100"
        >
          Download CV
        </a>
      )}
    </Section>
  )
}
