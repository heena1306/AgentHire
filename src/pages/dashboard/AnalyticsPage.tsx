import { motion } from 'framer-motion'
import { Card } from '../../ui/Card'
import { fadeInUp, staggerContainer } from '../../lib/motion'

const series = [
  { label: 'Jan', v: 42 },
  { label: 'Feb', v: 54 },
  { label: 'Mar', v: 48 },
  { label: 'Apr', v: 66 },
  { label: 'May', v: 72 },
  { label: 'Jun', v: 81 },
]

export function AnalyticsPage() {
  const max = Math.max(...series.map((s) => s.v))

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Analytics</h2>
        <p className="mt-1 text-sm text-white/55">Minimal charts with glow — no chart library required.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Time-to-hire</p>
              <p className="mt-2 text-2xl font-bold text-white">Down 14%</p>
              <p className="mt-1 text-xs text-primary/90">vs trailing quarter</p>
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/55">
              Updated live
            </div>
          </div>

          <div className="mt-8 flex h-56 items-end gap-3">
            {series.map((s) => {
              const h = Math.max(18, Math.round((s.v / max) * 200))
              return (
                <div key={s.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <motion.div
                    initial={{ height: 0, opacity: 0.35 }}
                    whileInView={{ height: h, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[52px] rounded-t-lg bg-gradient-to-t from-primary/10 via-primary/60 to-sky-200/90 shadow-[0_0_24px_rgba(59,130,246,0.45)]"
                  />
                  <span className="text-[11px] font-medium text-white/40">{s.label}</span>
                </div>
              )
            })}
          </div>
        </Card>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-4">
          {[
            { t: 'Pass-through', v: '62%', d: 'Phone → onsite' },
            { t: 'AI screen accuracy', v: '91%', d: 'Human-validated sample' },
            { t: 'Offer accept', v: '84%', d: 'Rolling 90 days' },
          ].map((x) => (
            <motion.div key={x.t} variants={fadeInUp}>
              <Card hoverLift={false} className="!p-4">
                <p className="text-xs uppercase tracking-wide text-white/40">{x.t}</p>
                <p className="mt-2 text-2xl font-extrabold text-white">{x.v}</p>
                <p className="mt-1 text-xs text-white/45">{x.d}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
