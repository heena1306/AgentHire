import { motion } from 'framer-motion'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { AppBackground } from './AppBackground'
import { Logo } from '../components/Logo'
import { fadeInUp } from '../lib/motion'
import { DashboardProvider } from '../lib/DashboardContext'


const nav = [
  { to: '/dashboard', label: 'Overview', end: true },
  { to: '/dashboard/jobs', label: 'Jobs' },
  { to: '/dashboard/candidates', label: 'Candidates' },
  { to: '/dashboard/ai-recommendations', label: 'AI Recommendations' },
  { to: '/dashboard/interviews', label: 'Interviews' },
  { to: '/dashboard/analytics', label: 'Analytics' },
  { to: '/dashboard/settings', label: 'Settings' },
]

export function DashboardLayout() {
  const location = useLocation()
  const title =
    nav.find((n) => (n.end ? location.pathname === n.to : location.pathname.startsWith(n.to)))
      ?.label ?? 'Dashboard'

  return (
    <>
      <AppBackground dense />
      <div className="relative z-10 flex min-h-dvh text-white">
        <aside className="glass-panel hidden w-64 shrink-0 flex-col border-y-0 border-l-0 border-r-white/10 p-5 md:flex">
          <div className="mb-10 flex items-center gap-2 px-1">
            <Logo />
            <span className="text-sm font-semibold tracking-wide text-white/90">AgentHire</span>
          </div>
          <nav className="flex flex-1 flex-col gap-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    'rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'border border-white/10 bg-white/10 text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.55)]'
                      : 'text-white/55 hover:border hover:border-white/10 hover:bg-white/[0.04] hover:text-white',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-white/50">
            Workspace synced. AI ranking active.
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="glass-panel flex items-center justify-between gap-4 rounded-none border-x-0 border-t-0 px-4 py-4 md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex md:hidden">
                <Logo />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">Dashboard</p>
                <h1 className="truncate text-lg font-semibold text-white">{title}</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/60 sm:block">
                Live pipeline · 12 open roles
              </div>
              <div className="h-9 w-9 rounded-full border border-white/10 bg-gradient-to-br from-primary/40 to-accent/40 shadow-[0_0_20px_rgba(59,130,246,0.35)]" />
            </div>
          </header>


          <motion.div
            key={location.pathname}
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            className="flex-1 overflow-auto p-4 md:p-8"
          >
            <DashboardProvider>
              <Outlet />
            </DashboardProvider>
          </motion.div>

        </div>
      </div>

      <nav className="glass-panel fixed bottom-0 left-0 right-0 z-20 flex justify-around border-x-0 border-b-0 border-t-white/10 p-2 md:hidden">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              [
                'rounded-lg px-2 py-2 text-[10px] font-medium',
                isActive ? 'text-primary' : 'text-white/50',
              ].join(' ')
            }
          >
            {item.label.split(' ')[0]}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
