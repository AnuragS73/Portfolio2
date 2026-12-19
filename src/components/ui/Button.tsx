import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  href?: string
  download?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export function Button({
  children,
  variant = 'primary',
  href,
  download,
  onClick,
  className = '',
  type = 'button',
}: ButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-accent-500 text-white hover:bg-accent-400'
      : 'border border-accent-500 bg-transparent text-accent-400 hover:border-accent-400 hover:text-ink-100'

  const commonClassName = `inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200 ${styles} ${className}`

  if (href) {
    return (
      <a href={href} download={download} className={commonClassName} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={commonClassName}>
      {children}
    </button>
  )
}
