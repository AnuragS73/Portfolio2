import { render, screen } from '@testing-library/react'
import { portfolio } from '../../data/portfolio'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders name, current year and footer navigation', () => {
    render(
      <Footer
        personal={portfolio.personal}
        navigation={portfolio.navigation}
        linkedinUrl="https://www.linkedin.com/in/anusarsarkar73/"
        githubUrl="https://github.com/AnuragS73"
      />,
    )

    expect(screen.getAllByText(portfolio.personal.fullName).length).toBeGreaterThan(0)
    expect(screen.getByText(new RegExp(`${new Date().getFullYear()} Anurag Sarkar`))).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Footer' })).toBeInTheDocument()
  })
})
