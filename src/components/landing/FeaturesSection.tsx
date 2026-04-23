import { motion } from 'framer-motion'
import { Card } from '../../ui/Card'
import { fadeInUp, staggerContainer } from '../../lib/motion'

const items = [
  {
    title: 'AI Resume Screening',
    body: 'Parse resumes, score skills, and flag risks in seconds with calibrated rubrics.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 4h10v16H7z" />
        <path d="M9 8h6M9 12h4" />
      </svg>
    ),
  },
  {
    title: 'Smart Matching',
    body: 'Vector match candidates to roles with explainable signals hiring teams can trust.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
        <path d="M12 12l7-4M12 12v10M12 12L5 8" />
      </svg>
    ),
  },
  {
    title: 'Automated Interviews',
    body: 'Structured AI interviews with rubric scoring and async candidate experiences.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 7h16v10H4z" />
        <path d="M9 17v3h6v-3" />
      </svg>
    ),
  },
  {
    title: 'Analytics Dashboard',
    body: 'Funnel health, time-to-hire, and diversity insights with glass-grade visual polish.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 19V5M10 19v-6M16 19V9M22 19v-11" />
      </svg>
    ),
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/90">Features</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Everything you need to run AI-native hiring
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/55 md:text-base">
            Glass surfaces, depth lighting, and motion that feels premium — not a flat admin panel.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          {items.map((f) => (
            <motion.div key={f.title} variants={fadeInUp}>
              <Card className="h-full">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-primary/25 to-accent/20 text-sky-100 shadow-[0_0_30px_-8px_rgba(59,130,246,0.65)]">
                    {f.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-white/55">{f.body}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
