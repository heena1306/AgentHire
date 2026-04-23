import { useId } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button, ButtonLink } from '../../ui/Button'
import { fadeInUp, staggerContainer } from '../../lib/motion'

function SparkleIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 text-sky-200" fill="currentColor" aria-hidden>
      <path d="M10 1.5l1.2 3.7h3.8L12.9 8l1.2 3.7L10 10.5 6.9 11.7 8.1 8 4.3 5.2h3.8L10 1.5z" />
    </svg>
  )
}

/**
 * Single continuous horizon arc (NEONE-style): one cubic Bézier, symmetric, unbroken across full width.
 * M → C → : smooth “planetary horizon” — not two side segments.
 */
const HORIZON_ARC_D = 'M 70 332 C 70 48 910 48 910 332'

export function HeroSection() {
  const uid = useId().replace(/:/g, '')
  const gid = `arc-stroke-${uid}`
  const fGlow = `arc-glow-${uid}`
  const fSoft = `arc-soft-${uid}`

  const { scrollYProgress } = useScroll()
  const arcY = useTransform(scrollYProgress, [0, 0.2], [0, 20])

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden pb-20 pt-16 md:pb-32 md:pt-24">
      {/* Deep navy / black base gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[#020617]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% -5%, rgba(20, 60, 130, 0.2) 0%, transparent 50%), linear-gradient(180deg, #020617 0%, #030712 100%)',
        }}
      />

      {/* Ambient Light Rays from top center */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] opacity-10"
        style={{
          background:
            'repeating-conic-gradient(from 0deg at 50% -10%, transparent 0deg 10deg, rgba(148, 190, 255, 0.05) 12deg 14deg, transparent 16deg 26deg)',
          maskImage: 'linear-gradient(180deg, black 0%, transparent 80%)',
        }}
      />

      {/* Subtle particles / star dots near bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 85%, white 0.5px, transparent 1px),
            radial-gradient(circle at 35% 70%, white 0.5px, transparent 1px),
            radial-gradient(circle at 55% 90%, white 0.5px, transparent 1px),
            radial-gradient(circle at 75% 65%, white 0.5px, transparent 1px),
            radial-gradient(circle at 90% 80%, white 0.5px, transparent 1px)
          `,
          backgroundSize: '400px 400px',
        }}
      />

      <motion.div
        style={{ y: arcY }}
        animate={{
          scale: [1, 1.01, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute inset-0 flex items-start justify-center"
      >
        <div className="relative mt-[-10%] w-[min(1200px,150vw)]">
          <svg
            viewBox="0 0 1000 400"
            className="w-full opacity-90"
            fill="none"
            aria-hidden
            preserveAspectRatio="xMidYMin meet"
          >
            <defs>
              <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                <stop offset="30%" stopColor="#60a5fa" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#dbeafe" stopOpacity="1" />
                <stop offset="70%" stopColor="#60a5fa" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
              <filter id={fGlow} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="25" />
              </filter>
              <filter id={fSoft} x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>

            {/* Glowing Semi-circular Arc (Horizon Style) */}
            <motion.path
              d="M 50 350 Q 500 50 950 350"
              stroke="#3b82f6"
              strokeWidth="40"
              strokeOpacity="0.2"
              filter={`url(#${fGlow})`}
              animate={{ opacity: [0.4, 0.6, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 50 350 Q 500 50 950 350"
              stroke="#60a5fa"
              strokeWidth="12"
              strokeOpacity="0.4"
              filter={`url(#${fSoft})`}
              animate={{ opacity: [0.6, 0.8, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path
              d="M 50 350 Q 500 50 950 350"
              stroke={`url(#${gid})`}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex max-w-5xl flex-col items-center px-6 text-center"
      >
        <motion.div
          variants={fadeInUp}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[13px] font-medium text-blue-200/80 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
          </span>
          New: AI-Powered Talent Sourcing
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="max-w-4xl text-balance text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Hire Smarter with{' '}
          <span className="bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent">
            AgentHire AI
          </span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-blue-100/60 md:text-xl"
        >
          The next generation of recruitment. Automate your hiring workflow with 
          intelligent agents that source, screen, and schedule top talent effortlessly.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
        >
<ButtonLink to="/signup" variant="primary">
            Get Started Free
          </ButtonLink>
          <Button variant="glass" onClick={() => {}}>
            Watch Demo
          </Button>
        </motion.div>
      </motion.div>

      {/* Bottom fade for smooth transition to next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#020617] to-transparent" />
    </section>
  )
}
