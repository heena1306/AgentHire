import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AppBackground } from '../layout/AppBackground'
import { FacebookContinueButton, GitHubContinueButton, GoogleContinueButton } from '../components/SocialLoginButtons'
import { Logo } from '../components/Logo'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { staggerContainer } from '../lib/motion'

type Mode = 'login' | 'signup'

export function AuthPage({ mode }: { mode: Mode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [remember, setRemember] = useState(true)
  const [email, setEmail] = useState('merveavsar@mail.com')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirm, setConfirm] = useState('')

  const heading = mode === 'login' ? 'Welcome back' : 'Create your account'
  const sub =
    mode === 'login'
      ? 'Please enter your details to sign in.'
      : 'Start hiring with AI-native workflows in minutes.'

  const flipHref = useMemo(() => (mode === 'login' ? '/signup' : '/login'), [mode])
  const flipLabel = mode === 'login' ? 'Create Account' : 'Sign in'
  const authInputClass =
    'auth-input-animated !rounded-[14px] !border-[#5671a3]/55 !bg-[#0f1d3c]/58 !py-2.5 !text-[15px] !text-[#d5e5ff] placeholder:!text-[#7f97c0] focus:!border-[#78a1dc] focus:!ring-2 focus:!ring-[#78a1dc]/30'

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <>
      <AppBackground />
      <div className="relative z-10 flex min-h-dvh items-center justify-center px-4 py-14">
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          animate={{ backgroundPositionX: ['0%', '100%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, rgba(149,210,255,0.45) 0, transparent 2px), radial-gradient(circle at 70% 30%, rgba(149,210,255,0.35) 0, transparent 1.8px), radial-gradient(circle at 35% 75%, rgba(149,210,255,0.4) 0, transparent 1.6px)',
            backgroundSize: '180px 180px',
          }}
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-[24.5rem]"
        >
          <div className="pointer-events-none absolute -inset-10 rounded-[2.3rem] bg-gradient-to-b from-[#4f8de8]/14 via-[#2d63b8]/9 to-transparent blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[30px] border border-[#7897ca]/60 bg-[linear-gradient(180deg,rgba(28,51,94,0.52)_0%,rgba(14,30,60,0.56)_100%)] px-5 py-7 shadow-[inset_0_1px_0_rgba(211,228,255,0.18),0_0_0_1px_rgba(111,150,212,0.25),0_0_22px_-10px_rgba(76,146,240,0.32),0_22px_58px_-34px_rgba(15,35,84,0.72)] backdrop-blur-xl"
          >
            <div className="pointer-events-none absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-[#cfe1ff]/80 to-transparent" />
            <div className="pointer-events-none absolute -top-8 left-1/2 h-10 w-32 -translate-x-1/2 rounded-full bg-[#9fd2ff]/70 blur-[18px]" />
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 12% 14%, rgba(214,234,255,0.5) 0, transparent 1.2px), radial-gradient(circle at 70% 8%, rgba(159,206,255,0.45) 0, transparent 1px), radial-gradient(circle at 90% 22%, rgba(214,234,255,0.3) 0, transparent 1px)',
                backgroundSize: '130px 130px, 170px 170px, 110px 110px',
              }}
            />

            <div className="relative mx-auto flex max-w-sm flex-col items-center text-center">
              <div className="mb-4">
                <Logo className="h-12 w-12 rounded-2xl border border-[#6b89bc]/45 shadow-[0_6px_22px_-8px_rgba(87,147,239,0.55)]" />
              </div>
              <h1
                className={[
                  'font-semibold tracking-tight text-[#deebff]',
                  mode === 'login' ? 'text-[48px]' : 'text-4xl',
                ].join(' ')}
              >
                {heading}
              </h1>
              <p className="mt-1.5 text-sm text-[#9cb2d7]">{sub}</p>
            </div>

            <form className="relative mt-5 space-y-3.5" onSubmit={onSubmit}>
              {mode === 'signup' ? (
                <Input
                  label="Name"
                  placeholder="Alex Rivera"
                  value={name}
                  className={authInputClass}
                  onChange={(e) => setName(e.target.value)}
                />
              ) : null}

              {mode === 'login' ? (
                <div>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-wide text-[#8ea6cc]">Email</span>
                  <div className="relative">
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="auth-input-animated w-full rounded-[14px] border border-[#5671a3]/55 bg-[#0f1d3c]/58 py-2.5 pl-4 pr-16 text-[15px] text-[#d5e5ff] shadow-[inset_0_1px_0_rgba(170,200,248,0.12)] placeholder:text-[#7f97c0] focus:border-[#78a1dc] focus:outline-none focus:ring-2 focus:ring-[#78a1dc]/30"
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                    <motion.button
                      type="submit"
                      aria-label="Continue with email"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[11px] border border-[#73a8e5]/55 bg-gradient-to-b from-[#75cbff] to-[#49a7ec] text-[#0a1a37] shadow-[0_4px_14px_-8px_rgba(84,165,241,0.5)] transition-shadow duration-200 hover:shadow-[0_6px_18px_-8px_rgba(84,165,241,0.6)]"
                    >
                      <span className="text-lg">→</span>
                    </motion.button>
                  </div>
                </div>
              ) : (
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  className={authInputClass}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              )}

              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                className={authInputClass}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />

              {mode === 'signup' ? (
                <Input
                  label="Confirm password"
                  type="password"
                  placeholder="••••••••"
                  value={confirm}
                  className={authInputClass}
                  onChange={(e) => setConfirm(e.target.value)}
                  autoComplete="new-password"
                />
              ) : null}

              {mode === 'login' ? (
                <div className="flex items-center justify-between gap-4 pt-1">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-[#8ea6cc]">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="peer h-[18px] w-[18px] appearance-none rounded-[6px] border border-[#6a86b6]/55 bg-[#0f1d3c]/65 backdrop-blur-md transition-all checked:border-[#79a8e8] checked:bg-[#2f66b8]/45 checked:shadow-[0_0_0_1px_rgba(121,168,232,0.55),0_0_12px_-6px_rgba(84,165,241,0.7)] focus:outline-none focus:ring-2 focus:ring-[#79a8e8]/35"
                    />
                    <span className="-ml-[1.45rem] mt-[1px] hidden text-[10px] text-[#d8e9ff] peer-checked:inline">✓</span>
                    Remember me
                  </label>
                  <button
                    type="button"
                    className="text-sm font-medium text-[#83b9ef] hover:text-[#b8d7ff]"
                    onClick={() => window.alert('Password reset flow is not wired in this demo.')}
                  >
                    Forgot password?
                  </button>
                </div>
              ) : null}

              <Button
                type="submit"
                variant="glass"
                className="w-full !rounded-[14px] !border !border-[#79a8e8]/55 !bg-[linear-gradient(180deg,rgba(97,175,245,0.34)_0%,rgba(53,126,205,0.32)_100%)] !py-3.5 !text-sm !font-semibold !text-[#dceafe] !shadow-[0_0_0_1px_rgba(121,168,232,0.26),0_8px_20px_-14px_rgba(84,165,241,0.32)] hover:!shadow-[0_0_0_1px_rgba(121,168,232,0.34),0_10px_24px_-14px_rgba(84,165,241,0.45)] focus-visible:!border-[#96bcf0]"
              >
                {mode === 'login' ? 'Sign in' : 'Create account'}
              </Button>
            </form>

            <div className="relative mt-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#607fb0]/55 to-[#607fb0]/25" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7f96bd]">or</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#607fb0]/55 to-[#607fb0]/25" />
            </div>

            <div className="relative mt-5 space-y-3">
              <GoogleContinueButton />
              <FacebookContinueButton />
              <GitHubContinueButton />
            </div>

            <p className="relative mt-6 text-center text-sm text-[#8ea6cc]">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <Link
                to={`${flipHref}${location.search}`}
                className="font-semibold text-[#83b9ef] transition hover:text-[#b8d7ff]"
              >
                {flipLabel}
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </>
  )
}
