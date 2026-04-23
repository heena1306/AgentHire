import { motion } from 'framer-motion'
import type { HTMLAttributes, ReactNode } from 'react'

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

type MotionSafeDivProps = Omit<HTMLAttributes<HTMLDivElement>, MotionDomConflicts>

export function Card({
  children,
  className = '',
  hoverLift = true,
  ...rest
}: MotionSafeDivProps & {
  children: ReactNode
  hoverLift?: boolean
}) {
  return (
    <motion.div
      whileHover={
        hoverLift
          ? {
              scale: 1.01,
              y: -2,
              transition: { duration: 0.3, ease: 'easeInOut' },
            }
          : undefined
      }
      className={[
        'glass-panel relative overflow-hidden p-6 transition-all duration-300 ease-in-out hover:shadow-[0_20px_40px_-10px_rgba(59,130,246,0.2)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
