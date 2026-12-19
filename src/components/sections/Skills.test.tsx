import { render, screen } from '@testing-library/react'
import { portfolio } from '../../data/portfolio'
import { Skills } from './Skills'

describe('Skills', () => {
  it('renders category titles and known skills without proficiency indicators', () => {
    render(<Skills skills={portfolio.skills} />)

    expect(screen.getByRole('heading', { name: 'BI & Visualization' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Currently Learning' })).toBeInTheDocument()
    expect(screen.getByText('Power BI Desktop & Service')).toBeInTheDocument()
    expect(screen.getByText('Retrieval-Augmented Generation (RAG)')).toBeInTheDocument()
    expect(document.body.textContent).not.toContain('%')
  })
})
