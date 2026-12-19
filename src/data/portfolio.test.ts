import { portfolio } from './portfolio'

describe('portfolio data', () => {
  it('has no empty required strings and no phone field', () => {
    expect(portfolio.personal.fullName.trim()).not.toBe('')
    expect(portfolio.personal.designation.trim()).not.toBe('')
    expect(portfolio.personal.tagline.trim()).not.toBe('')
    expect(portfolio.personal.shortIntro.trim()).not.toBe('')

    for (const experience of portfolio.experience) {
      expect(experience.company.trim()).not.toBe('')
      expect(experience.role.trim()).not.toBe('')
      expect(experience.responsibilities.length).toBeGreaterThan(0)
    }

    for (const project of portfolio.projects) {
      expect(project.title.trim()).not.toBe('')
      expect(project.businessProblem.trim()).not.toBe('')
      expect(project.solution.trim()).not.toBe('')
    }

    expect(JSON.stringify(portfolio).toLowerCase()).not.toContain('phone')
  })

  it('orders experience newest first', () => {
    expect(portfolio.experience[0].id).toBe('affine-analytics')
    expect(portfolio.experience[1].id).toBe('financial-fabric')
  })

  it('uses valid project URLs and enables the approved resume', () => {
    for (const project of portfolio.projects) {
      if (project.githubUrl) expect(project.githubUrl).toMatch(/^https:\/\//)
      if (project.liveUrl) expect(project.liveUrl).toMatch(/^https:\/\//)
    }
    expect(portfolio.resume.enabled).toBe(true)
    expect(portfolio.resume.path).toBe('/Anurag_Sarkar_Resume.pdf')
    expect(portfolio.resume.fileName).toBe('Anurag_Sarkar_Resume.pdf')
  })

  it('audits every external URL and phone-like privacy patterns', () => {
    const externalUrls = [
      ...portfolio.contacts.map((contact) => contact.url),
      ...portfolio.projects.flatMap((project) => [project.githubUrl, project.liveUrl]),
    ].filter((url): url is string => typeof url === 'string')

    for (const url of externalUrls) {
      expect(url.startsWith('https://') || url.startsWith('mailto:')).toBe(true)
      expect(url).not.toContain(' ')
    }

    const serialized = JSON.stringify(portfolio)
    expect(serialized).not.toMatch(/\+91/)
    expect(serialized).not.toMatch(/\b\d{10,}\b/)
  })

  it('defines navigation items with valid section targets', () => {
    for (const item of portfolio.navigation) {
      expect(item.href).toMatch(/^#[a-z-]+$/)
      expect(['#about', '#experience', '#skills', '#projects', '#education', '#contact']).toContain(item.href)
    }
  })
})
