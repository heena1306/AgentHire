import { useState } from 'react'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'
import { Input } from '../../ui/Input'

export function SettingsPage() {
  const [notify, setNotify] = useState(true)

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-24 md:pb-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="mt-1 text-sm text-white/55">Profile and preferences — same glass language as the rest.</p>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-white">Profile</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Input label="Full name" defaultValue="Avery Collins" />
          <Input label="Work email" type="email" defaultValue="avery@company.com" />
          <Input label="Title" defaultValue="Head of Talent" className="md:col-span-2" />
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-white">Preferences</h3>
        <div className="mt-5 space-y-4">
          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-white">Email digests</p>
              <p className="text-xs text-white/45">Weekly summary of pipeline movement</p>
            </div>
            <input
              type="checkbox"
              checked={notify}
              onChange={(e) => setNotify(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-black/40 text-primary focus:ring-primary/60"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-white">Strict AI mode</p>
              <p className="text-xs text-white/45">Higher precision, fewer auto-advances</p>
            </div>
            <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-black/40 text-primary focus:ring-primary/60" />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="gradient" className="!rounded-xl !px-5 !py-2.5 !text-sm" onClick={() => window.alert('Saved (demo).')}>
            Save changes
          </Button>
          <Button variant="glass" className="!rounded-xl !px-5 !py-2.5 !text-sm" onClick={() => window.alert('Reset (demo).')}>
            Reset
          </Button>
        </div>
      </Card>
    </div>
  )
}
