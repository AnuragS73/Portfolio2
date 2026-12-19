import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import type { NavItem, PersonalInfo } from '../../types/portfolio'
import { Container } from '../ui/Container'

interface HeaderProps {
  navigation: NavItem[]
  personal: PersonalInfo
}

export function Header({ navigation, personal }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-navy-700/90 bg-navy-900/85 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a
            href="#top"
            aria-label="Go to top"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy-700 bg-navy-800 text-sm font-bold text-accent-400 transition-colors duration-200 hover:border-accent-500"
          >
            {personal.initials}
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink-300 transition-colors duration-200 hover:text-accent-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-navy-700 text-ink-100 md:hidden"
          >
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Primary mobile" className="pb-4 md:hidden">
            <ul className="grid gap-1 rounded-xl border border-navy-700 bg-navy-800 p-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-3 text-sm font-medium text-ink-300 hover:bg-navy-700 hover:text-accent-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </header>
  )
}
