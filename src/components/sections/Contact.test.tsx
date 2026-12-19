import { render, screen } from '@testing-library/react'
import { portfolio } from '../../data/portfolio'
import { Contact } from './Contact'

describe('Contact', () => {
  it('shows LinkedIn and GitHub while hiding email by default', () => {
    render(
      <Contact
        contacts={portfolio.contacts}
        showEmailPublicly={false}
        resume={portfolio.resume}
      />,
    )

    expect(screen.getByText('LinkedIn')).toBeInTheDocument()
    expect(screen.getByText('GitHub')).toBeInTheDocument()
    expect(screen.queryByText('Email')).not.toBeInTheDocument()
  })

  it('shows email when explicitly enabled and contains no form controls', () => {
    const { container } = render(
      <Contact
        contacts={portfolio.contacts}
        showEmailPublicly
        resume={portfolio.resume}
      />,
    )

    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(container.querySelector('form')).not.toBeInTheDocument()
    expect(container.querySelector('input')).not.toBeInTheDocument()
  })
})
