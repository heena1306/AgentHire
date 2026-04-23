import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { label, hint, id, className = '', ...props },
  ref,
) {
  const inputId = id ?? label.replace(/\s+/g, '-').toLowerCase()
  return (
    <label htmlFor={inputId} className="block w-full space-y-2">
      <span className="text-xs font-medium uppercase tracking-wide text-white/45">{label}</span>
      <input
        ref={ref}
        id={inputId}
        className={[
          'w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white backdrop-blur-md transition-all duration-300',
          'placeholder:text-white/25',
          'focus:border-blue-400/50 focus:outline-none focus:ring-0 focus:shadow-[0_0_15px_rgba(59,130,246,0.15)]',
          className,
        ].join(' ')}
        {...props}
      />
      {hint ? <p className="text-xs text-white/40">{hint}</p> : null}
    </label>
  )
})
