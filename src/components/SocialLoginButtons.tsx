import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import { useGoogleLogin } from '@react-oauth/google'

function Arrow() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#0B1A3A]/80 backdrop-blur-sm border border-[#2563EB]/40 text-[#3B82F6] transition-all hover:border-[#3B82F6]/60 hover:shadow-[0_0_12px_rgba(59,130,246,0.3)]">
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 10h12M11 6l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#60a5fa]" aria-hidden>
      <path
        fill="currentColor"
        d="M12 10.2v3.6h5.1c-.22 1.18-.88 2.18-1.87 2.85l3.02 2.34c1.76-1.62 2.75-4 2.75-6.83 0-.66-.06-1.3-.18-1.91H12z"
      />
      <path
        fill="currentColor"
        d="M5.27 14.43l-.75.57-2.12 1.64C3.97 19.45 7.6 22 12 22c3 0 5.52-.98 7.36-2.66l-3.02-2.34c-.84.56-1.92.9-3.34.9-2.57 0-4.75-1.74-5.53-4.07z"
        opacity=".35"
      />
      <path
        fill="currentColor"
        d="M5.27 9.57A6.97 6.97 0 0 0 5 12c0 1.1.26 2.14.73 3.07l3.7-2.87A4.07 4.07 0 0 1 12 9.09c1.09 0 2.11.4 2.89 1.05l2.17-2.17C15.51 6.59 13.86 6 12 6 7.6 6 3.97 8.55 2.4 12.36l2.87-2.79z"
        opacity=".55"
      />
    </svg>
  )
}

function GoogleInner() {
  const login = useGoogleLogin({
    onSuccess: (res) => {
      if (import.meta.env.DEV) {
        window.console.log('Google OAuth success', res)
      }
      window.alert('Google sign-in succeeded (demo). Inspect the console for token details.')
    },
    onError: () => window.alert('Google sign-in failed.'),
  })

  return (
    <Button
      variant="glass"
      className="rounded-xl w-full justify-between px-4 py-3 text-sm"
      onClick={() => login()}
    >
      <span className="flex items-center gap-3">
        <GoogleIcon />
        Continue with Google
      </span>
      <Arrow />
    </Button>
  )
}

export function GoogleContinueButton() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined
  if (!clientId) {
    return (
      <Button
        variant="glass"
        className="rounded-xl w-full justify-between px-4 py-3 text-sm"
        onClick={() =>
          window.alert(
            'Add VITE_GOOGLE_CLIENT_ID to client/.env (Google OAuth Web client) to enable live Google sign-in.',
          )
        }
      >
        <span className="flex items-center gap-3">
          <GoogleIcon />
          Continue with Google
        </span>
        <Arrow />
      </Button>
    )
  }

  return <GoogleInner />
}

export function FacebookContinueButton() {
  return (
    <Button
      variant="glass"
      className="rounded-xl w-full justify-between px-4 py-3 text-sm"
      onClick={() => window.alert('Facebook sign-in UI only (wire your provider).')}
    >
      <span className="flex items-center gap-3">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#60a5fa]" aria-hidden>
          <path
            fill="currentColor"
            d="M13.5 22v-8h2.7l.4-3h-3.1V9c0-.9.3-1.5 1.6-1.5H17V5.1A23 23 0 0 0 14.2 5C11.6 5 10 6.5 10 9.1V11H7v3h3v8h3.5z"
          />
        </svg>
        Continue with Facebook
      </span>
      <Arrow />
    </Button>
  )
}

export function GitHubContinueButton() {
  return (
    <Button
      variant="glass"
      className="rounded-xl w-full justify-between px-4 py-3 text-sm"
      onClick={() => window.alert('GitHub sign-in UI only (wire your provider).')}
    >
      <span className="flex items-center gap-3">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#60a5fa]" aria-hidden>
          <path
            fill="currentColor"
            d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.9 10.9c.6.1.8-.25.8-.55v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.65-1.3-1.65-1.1-.75.08-.73.08-.73 1.2.08 1.85 1.25 1.85 1.25 1.05 1.8 2.75 1.3 3.4 1 .1-.8.4-1.3.75-1.6-2.55-.3-5.2-1.28-5.2-5.7 0-1.25.45-2.28 1.2-3.08-.15-.3-.52-1.52.1-3.18 0 0 .98-.3 3.2 1.2a10.9 10.9 0 0 1 5.8 0c2.22-1.5 3.2-1.2 3.2-1.2.62 1.66.25 2.88.12 3.18.75.8 1.2 1.83 1.2 3.08 0 5.45-2.67 6.4-5.22 6.7.42.35.8 1.08.8 2.18v3.23c0 .3.2.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
          />
        </svg>
        Continue with GitHub
      </span>
      <Arrow />
    </Button>
  )
}
