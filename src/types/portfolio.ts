export interface PersonalInfo {
  fullName: string
  initials: string
  designation: string
  tagline: string
  shortIntro: string
  summary: string
  location: string
  yearsOfExperience: string
  currentFocus?: string
  domainExpertise: DomainExpertise[]
  highlights: Highlight[]
  heroStats: Stat[]
}

export interface DomainExpertise {
  title: string
  description: string
}

export interface Highlight {
  label: string
  description: string
}

export interface Stat {
  value: string
  label: string
}

export interface Experience {
  id: string
  company: string
  location: string
  role: string
  roleNote?: string
  startDate: string
  endDate: string
  summary?: string
  responsibilities: string[]
  achievements: Achievement[]
}

export interface Achievement {
  text: string
  metric?: string
}

export type SkillCategoryId =
  | 'bi-visualization'
  | 'data-engineering-automation'
  | 'cloud-databases'
  | 'programming-analytics'
  | 'emerging-technologies'

export interface SkillCategory {
  id: SkillCategoryId
  title: string
  description?: string
  skills: string[]
}

export interface Project {
  id: string
  title: string
  category: string
  type: 'personal' | 'professional'
  businessProblem: string
  solution: string
  techStack: string[]
  businessImpact: string
  achievements: string[]
  githubUrl?: string
  liveUrl?: string
}

export interface Education {
  id: string
  degree: string
  field: string
  institution: string
  startYear: string
  endYear: string
}

export interface Certification {
  id: string
  title: string
  issuer: string
  date: string
}

export type ContactLinkType = 'email' | 'linkedin' | 'github' | 'portfolio'

export interface ContactLink {
  type: ContactLinkType
  label: string
  url: string
  displayValue: string
}

export interface ResumeConfig {
  enabled: boolean
  path: string
  fileName: string
}

export interface NavItem {
  label: string
  href: string
}

export interface PortfolioData {
  personal: PersonalInfo
  navigation: NavItem[]
  experience: Experience[]
  skills: SkillCategory[]
  projects: Project[]
  education: Education[]
  certifications: Certification[]
  contacts: ContactLink[]
  resume: ResumeConfig
  showEmailPublicly: boolean
}
