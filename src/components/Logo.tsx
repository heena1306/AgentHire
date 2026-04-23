import { useId } from 'react'

export function Logo({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const gid = `g-${uid}`
  const fid = `f-${uid}`

  return (
    <div
      className={[
        'relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] shadow-[0_0_24px_-4px_rgba(59,130,246,0.55)] backdrop-blur-md',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
        <path
          d="M6 16L10 8h12l4 8-4 8H10L6 16Z"
          stroke={`url(#${gid})`}
          strokeWidth="1.4"
          fill={`url(#${fid})`}
        />
        <circle cx="16" cy="16" r="2.2" fill="#E8F0FF" />
        <defs>
          <linearGradient id={gid} x1="6" y1="8" x2="26" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#93C5FD" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id={fid} x1="10" y1="8" x2="22" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgba(59,130,246,0.35)" />
            <stop offset="1" stopColor="rgba(139,92,246,0.25)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
