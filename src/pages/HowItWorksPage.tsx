import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { fadeInUp, staggerContainer } from '../lib/motion'

const steps = [
  {
    title: 'Post a Job',
    body: 'Paste a JD or brief prompt — AgentHire structures skills, seniority, and must-haves.',
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
  {
    title: 'AI filters candidates',
    body: 'Resumes become signals; applicants are stack-ranked with transparent reasoning you can audit.',
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 7h16v10H4z" />
        <path d="M8 11h8M8 15h5" />
      </svg>
    ),
  },
  {
    title: 'Hire the best match',
    body: 'Run panels, async interviews, and offers with analytics that stay in sync with your team.',
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
]

export function HowItWorksPage() {
  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent/90">How it works</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Three calm steps</h1>
          <p className="mt-4 text-sm text-white/55 md:text-base">From req to offer — without losing the premium feel.</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {steps.map((s, i) => (
            <motion.div key={s.title} variants={fadeInUp}>
              <Card className="relative h-full">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-primary/25 to-accent/15 text-sky-100 shadow-[0_0_24px_-8px_rgba(59,130,246,0.45)]">
                  {s.icon}
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Step {i + 1}</p>
                <h2 className="mt-2 text-lg font-semibold text-white">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{s.body}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
