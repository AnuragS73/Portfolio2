import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the portfolio setup heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Portfolio setup complete' })).toBeInTheDocument()
  })
})
