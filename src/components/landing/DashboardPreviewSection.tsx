import { motion, useScroll, useTransform } from 'framer-motion'
import { fadeInUp } from '../../lib/motion'

export function DashboardPreviewSection() {
  const { scrollYProgress } = useScroll()
  const previewY = useTransform(scrollYProgress, [0, 1], [0, -24])

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/90">Dashboard preview</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Command center for hiring</h2>
          <p className="mt-4 text-sm text-white/55 md:text-base">
            A mock surface that mirrors the real dashboard — glass, glow, and calm hierarchy.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="relative mt-12"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-primary/25 via-accent/15 to-primary/20 blur-3xl" />
          <motion.div style={{ y: previewY }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              animate={{ y: [0, -4, 0] }}
              className="glass-panel-strong relative overflow-hidden rounded-[1.75rem] p-1"
            >
              <div className="rounded-[1.4rem] border border-white/10 bg-[#050816]/80 p-4 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs text-white/45">Pipeline</p>
                  <p className="text-lg font-semibold text-white">Senior Product Designer</p>
                </div>
                <div className="flex gap-2">
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                    142 applicants
                  </span>
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-sky-100">
                    AI ranked
                  </span>
                </div>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {[
                  { label: 'Top match', value: '94%', tone: 'from-primary/40 to-sky-300/30' },
                  { label: 'Interview pass', value: '78%', tone: 'from-accent/40 to-violet-300/30' },
                  { label: 'Time saved', value: '31h', tone: 'from-sky-400/30 to-primary/30' },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_0_30px_-12px_rgba(59,130,246,0.45)]"
                  >
                    <p className="text-xs text-white/45">{k.label}</p>
                    <p
                      className={`mt-2 bg-gradient-to-r ${k.tone} bg-clip-text text-2xl font-bold text-transparent`}
                    >
                      {k.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Recent activity</p>
                  <ul className="mt-3 space-y-2 text-sm text-white/65">
                    <li>AI advanced 12 candidates to panel review</li>
                    <li>New role published: Forward Deployed Engineer</li>
                    <li>Interview rubric updated for Sales</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Signals</p>
                  <div className="mt-4 flex h-28 items-end gap-2">
                    {[40, 70, 52, 88, 64, 92, 58].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-primary/10 to-primary/70 shadow-[0_0_18px_rgba(59,130,246,0.35)]"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
