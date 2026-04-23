import { motion } from 'framer-motion'
import { Card } from '../../ui/Card'
import { fadeInUp, staggerContainer } from '../../lib/motion'

const docs = [
  { title: 'API Reference', body: 'REST + webhooks for ATS sync, scoring, and audit logs.' },
  { title: 'Security & Compliance', body: 'Data residency, RBAC, and red-team hardened prompts.' },
  { title: 'Playbooks', body: 'Templates for eng, GTM, and executive hiring loops.' },
]

export function DocsSection() {
  return (
    <section id="docs" className="relative py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">Docs</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Ship with confidence</h2>
          <p className="mt-4 text-sm text-white/55 md:text-base">
            Everything your platform team needs to wire AgentHire into your stack.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {docs.map((d) => (
            <motion.a
              key={d.title}
              href="#"
              variants={fadeInUp}
              className="block outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
            >
              <Card hoverLift className="h-full transition-[border,box-shadow] hover:border-primary/35">
                <h3 className="text-lg font-semibold text-white">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{d.body}</p>
                <p className="mt-4 text-xs font-semibold text-primary">Open guide →</p>
              </Card>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
