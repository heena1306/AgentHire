import { motion } from 'framer-motion'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type MotionDomConflicts =
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onDragEnter'
  | 'onDragExit'
  | 'onDragLeave'
  | 'onDragOver'
  | 'onDrop'
  | 'onAnimationStart'
  | 'onAnimationEnd'

type MotionSafeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, MotionDomConflicts>

type MotionSafeLinkProps = Omit<LinkProps, MotionDomConflicts>

type Variant = 'primary' | 'glass' | 'ghost'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary:
    'relative bg-[#0A1630]/80 px-8 py-3.5 text-white backdrop-blur-md border border-transparent before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-r before:from-[#0A1630] via-[#3B82F6]/30 to-[#60A5FA]/20 before:p-[1px] before:mask-composite-exclude shadow-[0_0_15px_rgba(59,130,246,0.15)] hover:border-[#3B82F6]/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] hover:before:from-[#0A1630]/70 active:scale-[0.97]',
  glass:
    'bg-[#0B1A3A]/60 border border-[#3B82F6]/40 px-8 py-3.5 text-white backdrop-blur-xl hover:bg-[#3B82F6]/5 hover:border-[#3B82F6]/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.28)] active:scale-[0.97]',
  ghost: 'px-4 py-2 text-sm text-white/70 hover:text-[#3B82F6] hover:border-[#3B82F6]/40 hover:shadow-[0_0_12px_rgba(59,130,246,0.25)]',
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: MotionSafeButtonProps & {
  variant?: Variant
  children: ReactNode
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -1, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={[base, variants[variant], className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </motion.button>
  )
}

const MotionLink = motion(Link)

export function ButtonLink({
  variant = 'primary',
  className = '',
  children,
  ...props
}: MotionSafeLinkProps & { variant?: Variant; children: ReactNode }) {
  return (
    <MotionLink
      whileHover={{ y: -1, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={[base, variants[variant], className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </MotionLink>
  )
}
