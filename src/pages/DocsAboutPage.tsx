import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { fadeInUp, staggerContainer } from '../lib/motion'

export function DocsAboutPage() {
  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">About</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">What is AgentHire?</h1>
          <p className="mt-4 text-sm leading-relaxed text-white/60 md:text-base">
            AgentHire is an AI-native hiring platform that helps teams screen faster, match smarter, and decide with
            explainable signals — wrapped in the same premium glass UI across marketing and product.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="mt-12 space-y-5"
        >
          <motion.div variants={fadeInUp}>
            <Card>
              <h2 className="text-lg font-semibold text-white">How the AI works</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Models turn resumes and applications into structured signals — skills, seniority, role fit, and risk
                flags — then rank candidates against your rubric. Every score is paired with short, human-readable
                rationale so recruiters stay in control.
              </p>
            </Card>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Card>
              <h2 className="text-lg font-semibold text-white">Privacy & control</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                You define what gets automated: screening depth, auto-advance rules, and human-in-the-loop gates.
                Audit logs and exportable summaries help People teams stay compliant without slowing down.
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
