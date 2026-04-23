import { useParams, Link } from 'react-router-dom'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'
import { Input } from '../../ui/Input'
import { useDashboard } from '../../lib/DashboardContext'
import { useState } from 'react'
import type { Job } from '../../data/mock'
type JobUpdateData = Pick<Job, 'title' | 'description' | 'location' | 'status'>


export function JobsDetailPage() {
  const { id } = useParams()
  const { jobs, updateJob, deleteJob } = useDashboard()
  const job = jobs.find(j => j.id === id)

  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState<JobUpdateData>({
    title: '',
    description: '',
    location: '',
    status: 'Open'
  })


  if (!job) {
    return (
      <div className="space-y-6 pb-24 md:pb-8">
        <Card className="text-center py-12">
          <h2 className="text-xl font-semibold text-white">Job not found</h2>
          <Link to="/dashboard/jobs">
            <Button variant="primary" className="!mt-4">
              Back to Jobs
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  const handleEditToggle = () => {
    if (editing) {
      updateJob(job.id, formData)
      setEditing(false)
    } else {
      setFormData({
        title: job.title,
        description: job.description,
        location: job.location,
        status: job.status
      })
      setEditing(true)
    }
  }

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/dashboard/jobs" className="text-sm font-medium text-white/55 hover:text-white">
          ← Back to jobs
        </Link>
      </div>

      <Card className="max-w-2xl">
        {editing ? (
          <div className="space-y-4">
            <Input
              label="Title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value })}
            />
            <Input
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value })}
            />
            <Input
              label="Location"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value })}
            />
            <select
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value as Job['status'] })}
              className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-sm backdrop-blur"
            >
              <option>Open</option>
              <option>Paused</option>
            </select>
            <div className="flex gap-2">
              <Button variant="primary" onClick={handleEditToggle}>
                Save
              </Button>
              <Button variant="ghost" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-white">{job.title}</h1>
            <p className="text-lg text-white/80">{job.description}</p>
            <p className="text-sm text-white/60">{job.location} · {job.applicants} applicants</p>
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
              job.status === 'Open' 
                ? 'bg-emerald-400/10 border-emerald-400/30 text-emerald-200' 
                : 'bg-white/5 border-white/10 text-white/50'
            }`}>
              {job.status}
            </span>
            <div className="flex gap-2 pt-4">
              <Button variant="ghost" onClick={() => setEditing(true)}>
                Edit
              </Button>
              <Button variant="ghost" className="text-red-300 hover:text-red-200" onClick={() => deleteJob(job.id)}>
                Delete
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

