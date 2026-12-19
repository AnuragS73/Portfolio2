import { render, screen } from '@testing-library/react'
import { portfolio } from '../../data/portfolio'
import { Experience } from './Experience'

describe('Experience', () => {
  it('renders both employers in reverse chronological order', () => {
    render(<Experience experience={portfolio.experience} />)

    expect(screen.getByText('Affine Analytics')).toBeInTheDocument()
    expect(screen.getByText('Financial Fabric LLC')).toBeInTheDocument()

    const affine = screen.getByText('Affine Analytics')
    const financialFabric = screen.getByText('Financial Fabric LLC')
    expect(
      affine.compareDocumentPosition(financialFabric) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })
})
