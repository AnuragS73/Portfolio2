import { render, screen } from '@testing-library/react'
import { portfolio } from '../../data/portfolio'
import { EducationCertifications } from './EducationCertifications'

describe('Education & Certifications', () => {
  it('renders both degrees and the certification', () => {
    render(
      <EducationCertifications
        education={portfolio.education}
        certifications={portfolio.certifications}
      />,
    )

    expect(screen.getByText('MSc — Economics')).toBeInTheDocument()
    expect(screen.getByText('BSc (Hons) — Economics')).toBeInTheDocument()
    expect(screen.getByText('Advanced Certification in Data Science & Machine Learning')).toBeInTheDocument()
  })
})
