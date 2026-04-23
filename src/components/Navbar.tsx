import { Link, NavLink } from 'react-router-dom'
import { ButtonLink } from '../ui/Button'
import { Logo } from './Logo'

function Chevron() {
  return (
    <svg className="ml-0.5 inline h-3 w-3 opacity-50" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

const links: { to: string; label: string; chevron?: boolean }[] = [
  { to: '/features', label: 'Templates', chevron: true },
  { to: '/features', label: 'Features' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/docs', label: 'Docs' },
  { to: '/pricing', label: 'Pricing', chevron: true },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-white/[0.04] bg-[#020617]/55 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="text-[15px] font-bold tracking-tight text-white">AgentHire</span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 text-[13px] font-medium text-white/65 md:flex lg:gap-8">
          {links.map((l) => (
            <NavLink
              key={`${l.to}-${l.label}`}
              to={l.to}
              className={({ isActive }) =>
                [
                  'nav-link relative inline-flex items-center py-1 transition-all duration-300 ease-in-out hover:text-white',
                  isActive ? 'text-white' : '',
                ].join(' ')
              }
            >
              {l.label}
              {l.chevron ? <Chevron /> : null}
              <span className="nav-underline-glow" />
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden text-sm font-medium text-white/75 transition hover:text-white sm:inline"
          >
            Sign in
          </Link>
          <ButtonLink
            to="/signup"
            variant="primary"
            className="hidden !px-5 !py-2.5 !text-sm sm:inline-flex"
          >
            Get Started
          </ButtonLink>
          <ButtonLink
            to="/signup"
            variant="primary"
            className="inline-flex !px-4 !py-2 !text-xs sm:hidden"
          >
            Start
          </ButtonLink>
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  )
}

import { useTheme } from '../lib/ThemeContext'
import { motion } from 'framer-motion'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05, rotate: 10 }}
      whileTap={{ scale: 0.95 }}
      className="p-2 rounded-lg backdrop-blur-sm hover:bg-white/10 dark:hover:bg-black/20 border border-white/10"
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </motion.button>
  )
}
