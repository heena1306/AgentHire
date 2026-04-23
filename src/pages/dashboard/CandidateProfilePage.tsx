import { Link, useParams } from 'react-router-dom'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'
import { AISuggestionButton } from '../../components/AISuggestionButton'
import { useDashboard } from '../../lib/DashboardContext'
import { formatDistanceToNow } from 'date-fns'

export function CandidateProfilePage() {
  const { id } = useParams()
  const { candidates } = useDashboard()
  const candidate = candidates.find((c) => c.id === id) ?? candidates[0]

  const getActivityLabel = (activity: any) => {
    switch (activity.type) {
      case 'applied':
        return 'Applied to role'
      case 'moved_stage':
        return `Moved to ${activity.to}`
      case 'shortlisted':
        return 'Shortlisted'
      default:
        return activity.type
    }
  }

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/dashboard/candidates" className="text-sm font-medium text-white/55 hover:text-white">
          ← Back to candidates
        </Link>
        <Button variant="glass" className="!rounded-xl !px-4 !py-2 !text-xs" onClick={() => window.alert('Export PDF')}>
          Export profile
        </Button>
      </div>

      <Card className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/25 blur-3xl" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex gap-4">
            <div className="h-16 w-16 rounded-2xl border border-white/10 bg-gradient-to-br from-primary/35 to-accent/25 shadow-[0_0_40px_-10px_rgba(59,130,246,0.65)]" />
            <div>
              <h2 className="text-2xl font-bold text-white">{candidate.name}</h2>
              <p className="mt-1 text-sm text-white/55">
                {candidate.role} · {candidate.location}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/65">
                  Stage: {candidate.stage}
                </span>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-sky-100">
                  Match {candidate.match}%
                </span>
              </div>
            </div>
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-black/30 p-4 md:w-auto">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Highlights</p>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              <li>Shipped 0→1 onboarding revamp with measurable retention lift.</li>
              <li>Strong written narrative; consistent ownership language across roles.</li>
              <li>Panel notes: probe depth on cross-team stakeholder management.</li>
            </ul>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/40">Experience</p>
          <div className="mt-4 space-y-4 text-sm text-white/65">
            <div className="rounded-xl border border-white/10 bg-black/25 p-4">
              <p className="text-sm font-semibold text-white">Principal Designer · Northwind</p>
              <p className="mt-1 text-xs text-white/40">2021 — Present</p>
              <p className="mt-3 leading-relaxed">
                Led design systems adoption across 6 product squads; introduced AI-assisted critique
                workflows that cut review cycles by 22%.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/25 p-4">
              <p className="text-sm font-semibold text-white">Product Designer · Lumen</p>
              <p className="mt-1 text-xs text-white/40">2017 — 2021</p>
              <p className="mt-3 leading-relaxed">
                Owned core growth surfaces; partnered with ML to ship personalized onboarding that
                improved activation for enterprise tenants.
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-white/40">AI review</p>
          <p className="mt-3 text-sm leading-relaxed text-white/65">
            Calibrated score {candidate.match}% with high confidence on craft depth. Minor uncertainty
            on staff-level scope — recommend system design panel.
          </p>
          <div className="mt-5">
            <AISuggestionButton />
          </div>
        </Card>
      </div>

{candidate.activity?.length > 0 ? (
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-white/40">Activity Timeline</p>
          <Card className="p-6">
            <div className="relative">
              <div className="absolute left-[10px] top-0 bottom-0 w-px bg-gradient-to-b from-blue-400/20 to-primary/20" />
              <div className="space-y-4">
                {candidate.activity
                  .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                  .map((activity, index, arr) => (
                    <div key={activity.timestamp} className="relative flex items-start gap-3 pl-8">
                      <div className="absolute left-0 flex w-5 h-5 items-center justify-center">
                        <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-primary to-blue-400 ring-2 ring-primary/30 shadow-lg" />
                      </div>
                      <div className="flex-1 min-w-0 rounded-xl p-3 backdrop-blur-sm bg-white/2 border border-white/10 hover:bg-white/5 transition-all duration-200">
                        <p className="text-sm font-medium text-white">{getActivityLabel(activity)}</p>
                        <p className="text-xs text-white/50">
                          {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                        </p>
                      </div>
                      {index < arr.length - 1 && (
                        <div className="absolute right-4 top-full h-full w-px bg-gradient-to-t from-blue-400/10 to-transparent" />
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </Card>
        </div>
      ) : (
        <Card className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-white/20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-white/40 mb-2">No activity yet</p>
          <p className="text-sm text-white/30">Activity will appear here when the candidate applies or moves through the pipeline.</p>
        </Card>
      )}
    </div>
  )
}
