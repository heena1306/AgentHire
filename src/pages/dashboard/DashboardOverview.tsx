import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Card } from '../../ui/Card'
import { AISuggestionButton } from '../../components/AISuggestionButton'
import { mockActivity, mockCandidates } from '../../data/mock'
import { fadeInUp, staggerContainer } from '../../lib/motion'

const stats = [
  { label: 'Jobs', value: '12', delta: '+2 open' },
  { label: 'Candidates', value: '1,284', delta: 'In pipeline' },
  { label: 'Hired', value: '34', delta: 'Last 90 days' },
  { label: 'Time-to-screen', value: '6.2h', delta: '-31% vs last month' },
]

export function DashboardOverview() {
  return (
    <div className="space-y-8 pb-24 md:pb-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">Today</p>
          <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">Overview</h2>
          <p className="mt-2 max-w-xl text-sm text-white/55">
            Live signals across your hiring funnel — glass cards, crisp metrics, and AI commentary on
            demand.
          </p>
        </div>
        <AISuggestionButton />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((s) => (
          <motion.div key={s.label} variants={fadeInUp}>
            <Card>
              <p className="text-xs font-medium uppercase tracking-wide text-white/45">{s.label}</p>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-white">{s.value}</p>
              <p className="mt-2 text-xs text-primary/90">{s.delta}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="grid gap-6 lg:grid-cols-3"
      >
        <motion.div variants={fadeInUp} className="lg:col-span-2">
          <Card className="lg:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-white/40">AI insights</p>
                <h3 className="mt-2 text-lg font-semibold text-white">Slate quality is trending up</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  Your top-of-funnel is attracting stronger seniority this week. AgentHire recommends
                  tightening the system design rubric for backend roles to reduce false positives.
                </p>
              </div>
              <div className="hidden rounded-2xl border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-semibold text-sky-100 shadow-[0_0_24px_rgba(59,130,246,0.35)] sm:block">
                Confidence 0.86
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Recent activity</p>
            <ul className="mt-4 space-y-4">
              {mockActivity.map((a) => (
                <li key={a.t} className="rounded-xl border border-white/10 bg-black/25 p-3">
                  <p className="text-[11px] font-medium text-white/35">{a.t}</p>
                  <p className="mt-1 text-sm text-white/70">{a.text}</p>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="grid gap-6 lg:grid-cols-2"
      >
        <motion.div variants={fadeInUp}>
          <Card>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Top matches</p>
              <Link to="/dashboard/candidates" className="text-xs font-medium text-primary hover:text-sky-200">
                View all
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {mockCandidates.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/dashboard/candidates/${c.id}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm transition hover:border-primary/35"
                  >
                    <span className="font-medium text-white/90">{c.name}</span>
                    <span className="bg-gradient-to-r from-primary to-sky-200 bg-clip-text text-sm font-bold text-transparent">
                      {c.match}%
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Pipeline (7d)</p>
            <div className="mt-4 flex h-36 items-end gap-2">
              {[32, 48, 40, 62, 55, 70, 58].map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[40px] rounded-t-md bg-gradient-to-t from-primary/15 to-primary/70"
                    style={{ minHeight: 8 }}
                  />
                  <span className="text-[10px] text-white/35">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-white/45">Volume steady — advance rate up slightly vs prior week.</p>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}
