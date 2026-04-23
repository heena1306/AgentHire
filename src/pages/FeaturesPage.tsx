import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { fadeInUp, staggerContainer } from '../lib/motion'

const features = [
  {
    title: 'AI Resume Screening',
    body: 'Structured parsing, skill graphs, and calibrated scoring so every resume gets a fair, explainable signal.',
  },
  {
    title: 'Smart Candidate Matching',
    body: 'Vector-style fit with role rubrics — see why a profile ranks where it does, instantly.',
  },
  {
    title: 'Automated Interviews',
    body: 'Async AI interviews with consistent rubrics and transcripts your team can trust.',
  },
  {
    title: 'Hiring Analytics',
    body: 'Funnel health, time-to-hire, and conversion — all in the same glass dashboard language.',
  },
  {
    title: 'AI Suggestions',
    body: 'Contextual recommendations on who to advance, what to probe, and where bias might creep in.',
  },
  {
    title: 'Dashboard Insights',
    body: 'A single command center for reqs, pipelines, and AI commentary without tab overload.',
  },
]

export function FeaturesPage() {
  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/90">Features</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Everything in one AI-native stack</h1>
          <p className="mt-4 text-sm leading-relaxed text-white/55 md:text-base">
            The same glass surfaces, depth, and blue light you see on the home page — extended across the full hiring lifecycle.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f) => (
            <motion.div key={f.title} variants={fadeInUp}>
              <Card className="h-full">
                <h2 className="text-lg font-semibold text-white">{f.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{f.body}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
