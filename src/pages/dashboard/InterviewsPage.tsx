import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'

const rows = [
  { who: 'Maya Chen', when: 'Today · 3:30 PM', type: 'AI structured', status: 'Scheduled' },
  { who: 'Jordan Lee', when: 'Tomorrow · 10:00 AM', type: 'Panel', status: 'Awaiting panelists' },
  { who: 'Samira Patel', when: 'Fri · 4:00 PM', type: 'Hiring manager', status: 'Ready' },
]

export function InterviewsPage() {
  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Interviews</h2>
          <p className="mt-1 text-sm text-white/55">Glass schedule cards with live readiness signals.</p>
        </div>
        <Button variant="glass" className="!rounded-2xl !px-5 !py-3 !text-sm" onClick={() => window.alert('Schedule interview')}>
          Schedule
        </Button>
      </div>

      <div className="grid gap-4">
        {rows.map((r) => (
          <Card key={r.who}>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">{r.who}</h3>
                <p className="mt-1 text-sm text-white/55">
                  {r.when} · {r.type}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-sky-100">
                  {r.status}
                </span>
                <Button variant="ghost" className="!text-xs" onClick={() => window.alert('Open runbook')}>
                  Runbook
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
