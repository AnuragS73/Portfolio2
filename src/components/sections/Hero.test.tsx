import { render, screen } from '@testing-library/react'
import { portfolio } from '../../data/portfolio'
import { Hero } from './Hero'

describe('Hero', () => {
  it('shows identity and primary navigation buttons', () => {
    render(<Hero personal={portfolio.personal} resume={portfolio.resume} />)

    expect(screen.getByRole('heading', { name: portfolio.personal.fullName })).toBeInTheDocument()
    expect(screen.getByText(portfolio.personal.designation)).toBeInTheDocument()
    expect(screen.queryByText(/Available for immediate joining/i)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View Projects' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact Me' })).toBeInTheDocument()
  })

  it('hides Download CV when disabled and shows it when enabled', () => {
    const disabled = render(<Hero personal={portfolio.personal} resume={{ ...portfolio.resume, enabled: false }} />)
    expect(screen.queryByRole('link', { name: /Download CV/ })).not.toBeInTheDocument()
    disabled.unmount()

    render(
      <Hero
        personal={portfolio.personal}
        resume={{ ...portfolio.resume, enabled: true, path: '/resume.pdf', fileName: 'Anurag_Sarkar_Resume.pdf' }}
      />,
    )
    expect(screen.getByRole('link', { name: /Download CV/ })).toHaveAttribute('download', 'Anurag_Sarkar_Resume.pdf')
  })
})
