import { render, screen, within } from '@testing-library/react'
import { portfolio } from '../../data/portfolio'
import { Projects } from './Projects'

describe('Projects', () => {
  it('renders five cards and only personal project link buttons', () => {
    render(<Projects projects={portfolio.projects} />)

    expect(screen.getByRole('heading', { name: 'Loan Approval & Credit Risk Prediction' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Telecom Customer Churn Prediction' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Gaming Customer Upgrade Propensity & Marketing Optimisation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Portfolio Intelligence Platform' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Near-Real-Time Intraday P&L Monitoring' })).toBeInTheDocument()

    const githubLinks = screen.getAllByRole('link', { name: /GitHub/ })
    const liveLinks = screen.getAllByRole('link', { name: /Live App/ })
    expect(githubLinks).toHaveLength(2)
    expect(liveLinks).toHaveLength(2)

    expect(githubLinks.map((link) => link.getAttribute('href'))).toEqual(
      expect.arrayContaining([
        'https://github.com/AnuragS73/2-Stage-Loan-Approval-System',
        'https://github.com/AnuragS73/customer_churn',
      ]),
    )
    expect(liveLinks.map((link) => link.getAttribute('href'))).toEqual(
      expect.arrayContaining([
        'https://2-stage-loan-approval-system-anurags73.streamlit.app/',
        'https://customerchurn-anurags73.streamlit.app/',
      ]),
    )

    for (const link of [...githubLinks, ...liveLinks]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }

    const professionalCards = screen.getAllByText('Professional case study')
    expect(professionalCards).toHaveLength(3)
    for (const label of professionalCards) {
      const card = label.closest('.rounded-xl')
      expect(card).toBeInstanceOf(HTMLElement)
      if (card instanceof HTMLElement) {
        expect(within(card).queryByRole('link')).not.toBeInTheDocument()
      }
    }
  })
})
