import { motion } from 'framer-motion'
import { ButtonLink } from '../../ui/Button'
import { fadeInUp } from '../../lib/motion'

export function CtaSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 text-center shadow-[0_0_80px_-20px_rgba(59,130,246,0.55)] backdrop-blur-2xl md:p-14"
        >
          <div className="pointer-events-none absolute inset-0">
            <motion.div
              className="absolute -left-24 top-0 h-64 w-64 rounded-full bg-primary/30 blur-3xl"
              animate={{ opacity: [0.45, 0.7, 0.45], scale: [0.96, 1.05, 0.96] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
              animate={{ opacity: [0.38, 0.62, 0.38], scale: [1, 1.06, 1] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            />
          </div>
          <div className="relative z-10 mx-auto max-w-2xl space-y-5">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Start hiring with AI today
            </h2>
            <p className="text-sm leading-relaxed text-white/60 md:text-base">
              Join teams using AgentHire to screen faster, match smarter, and deliver a candidate
              experience that feels futuristic — not robotic.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <ButtonLink to="/signup" variant="primary">
                Get Started
              </ButtonLink>
              <ButtonLink to="/login" variant="glass">
                Sign in
              </ButtonLink>
              <ButtonLink to="/contact" variant="glass">
                Contact
              </ButtonLink>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
