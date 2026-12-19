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

  it('uses valid project URLs and keeps resume disabled', () => {
    for (const project of portfolio.projects) {
      if (project.githubUrl) expect(project.githubUrl).toMatch(/^https:\/\//)
      if (project.liveUrl) expect(project.liveUrl).toMatch(/^https:\/\//)
    }
    expect(portfolio.resume.enabled).toBe(false)
  })
})
