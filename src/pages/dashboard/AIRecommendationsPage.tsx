import { Link } from 'react-router-dom'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'
import { mockCandidates } from '../../data/mock'

export function AIRecommendationsPage() {
  const top = [...mockCandidates].sort((a, b) => b.match - a.match).slice(0, 4)

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div>
        <h2 className="text-2xl font-bold text-white">AI recommendations</h2>
        <p className="mt-1 text-sm text-white/55">
          Suggested candidates ranked by multi-signal fit — hover cards for depth, click to open profiles.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {top.map((c, idx) => (
          <Card key={c.id} className="relative overflow-hidden">
            <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white/45">
              #{idx + 1} pick
            </div>
            <div className="flex items-start justify-between gap-4 pr-16">
              <div>
                <h3 className="text-lg font-semibold text-white">{c.name}</h3>
                <p className="mt-1 text-sm text-white/55">
                  {c.role} · {c.location}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-white/40">Match score</p>
                <div className="mt-2 flex items-end gap-2">
                  <p className="bg-gradient-to-r from-primary via-sky-200 to-accent bg-clip-text text-4xl font-black text-transparent">
                    {c.match}
                  </p>
                  <span className="pb-1 text-sm font-semibold text-white/45">/100</span>
                </div>
                <div className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent shadow-[0_0_18px_rgba(59,130,246,0.65)]"
                    style={{ width: `${c.match}%` }}
                  />
                </div>
              </div>

              <Link to={`/dashboard/candidates/${c.id}`}>
                <Button variant="gradient" className="!rounded-xl !px-4 !py-2 !text-xs">
                  Open profile
                </Button>
              </Link>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Why: strongest overlap on ambiguous problem framing + high communication clarity. Low risk
              on culture add; validate depth on system constraints in panel.
            </p>
          </Card>
        ))}
      </div>
    </div>
  )
}
