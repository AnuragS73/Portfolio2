import { fireEvent, render, screen } from '@testing-library/react'
import { portfolio } from '../../data/portfolio'
import { Header } from './Header'

describe('Header', () => {
  it('renders every navigation label', () => {
    render(<Header navigation={portfolio.navigation} personal={portfolio.personal} />)

    for (const item of portfolio.navigation) {
      expect(screen.getAllByText(item.label).length).toBeGreaterThan(0)
    }
  })

  it('toggles the mobile menu and closes it on Escape', () => {
    render(<Header navigation={portfolio.navigation} personal={portfolio.personal} />)

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById('mobile-navigation')).not.toBeNull()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})
