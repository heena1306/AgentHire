import { motion } from 'framer-motion'
import { Card } from '../../ui/Card'
import { fadeInUp, staggerContainer } from '../../lib/motion'

const steps = [
  {
    step: '01',
    title: 'Create a role',
    body: 'Drop a JD or prompt AgentHire — we structure skills, seniority, and deal-breakers.',
  },
  {
    step: '02',
    title: 'AI screens & matches',
    body: 'Resumes become signals. Candidates are stack-ranked with transparent reasoning.',
  },
  {
    step: '03',
    title: 'Interview & decide',
    body: 'Run async AI interviews, sync with your team, and close offers with analytics.',
  },
]

export function HowItWorksSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent/90">How it works</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Three luminous steps</h2>
          <p className="mt-4 text-sm text-white/55 md:text-base">
            A guided pipeline from intake to offer — tuned for speed without sacrificing rigor.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {steps.map((s) => (
            <motion.div key={s.step} variants={fadeInUp}>
              <Card className="relative h-full overflow-visible">
                <div className="absolute -top-3 left-6 rounded-full border border-white/15 bg-gradient-to-r from-primary/40 to-accent/35 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-[0_0_24px_rgba(59,130,246,0.45)]">
                  {s.step}
                </div>
                <div className="mt-6 space-y-3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-primary/20 to-accent/20 text-sky-100 shadow-[0_0_24px_-8px_rgba(59,130,246,0.65)]"
                  >
                    ✦
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-white/55">{s.body}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
