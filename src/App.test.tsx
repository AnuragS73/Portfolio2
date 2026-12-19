import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the portfolio heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Anurag Sarkar' })).toBeInTheDocument()
    for (const id of ['about', 'experience', 'skills', 'projects', 'education', 'contact']) {
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(document.querySelectorAll('h1')).toHaveLength(1)
    expect(document.querySelector('footer')).not.toBeNull()
  })
})
