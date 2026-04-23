import { useState } from 'react'
import { Card } from '../../ui/Card'
import { Button, ButtonLink } from '../../ui/Button'
import { Input } from '../../ui/Input'
import { useDashboard } from '../../lib/DashboardContext'
import { showToast } from '../../lib/toast'


interface FormData {
  title: string
  description: string
}

export function JobsPage() {
  const { jobs, addJob, updateJob, deleteJob } = useDashboard()

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<FormData>({ title: '', description: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedTitle = formData.title.trim()
    const trimmedDesc = formData.description.trim()
    if (!trimmedTitle || !trimmedDesc) {
      alert('Title and description are required')
      return
    }

    const newJobData = {
      title: trimmedTitle,
      description: trimmedDesc,
      location: 'Remote',
      applicants: 0,
      status: 'Open' as const
    }

    addJob(newJobData)
    setFormData({ title: '', description: '' })
    setShowForm(false)
    showToast('Job created successfully', 'success')
  }


  const handleDelete = (id: string) => {
    if (window.confirm('Delete this job?')) {
      deleteJob(id)
      showToast('Job deleted successfully', 'success')
    }
  }


  const isFormValid = formData.title.trim() && formData.description.trim()

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Jobs</h2>
          <p className="mt-1 text-sm text-white/55">Manage active reqs, applicants, and AI ranking profiles.</p>
        </div>
        <Button
          variant="primary"
          className="!rounded-2xl !px-5 !py-3 !text-sm"
          onClick={() => setShowForm(true)}
        >
          Create job
        </Button>
      </div>

      {showForm && (
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Job Title"
              name="title"
              placeholder="e.g. Senior Frontend Engineer"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
            <Input
              label="Description"
              name="description"
              placeholder="Brief description of the role..."
              value={formData.description}
              onChange={handleInputChange}
              required
            />
            <div className="flex flex-wrap gap-3 pt-2">
              <Button 
                type="submit" 
                variant="primary"
                className="!rounded-2xl !px-6 !py-2.5 !text-sm"
                disabled={!isFormValid || isSubmitting}
              >
                Create Job
              </Button>
              <Button 
                type="button"
                variant="ghost"
                className="!rounded-2xl !px-6 !py-2.5 !text-sm"
                onClick={() => {
                  setShowForm(false)
                  setFormData({ title: '', description: '' })
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid gap-4">
        {jobs.map((job) => (
          <Card key={job.id} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                <span
                  className={[
                    'rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
                    job.status === 'Open'
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                      : 'border-white/15 bg-white/[0.04] text-white/55',
                  ].join(' ')}
                >
                  {job.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-white/50">{job.location}</p>
              <p className="mt-2 text-sm text-white/70">{job.description}</p>
              <p className="mt-2 text-xs text-white/40">{job.applicants} applicants · AI screening enabled</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ButtonLink to="/dashboard/candidates" variant="glass" className="!rounded-xl !px-4 !py-2 !text-xs">
                View pipeline
              </ButtonLink>
              <Button variant="ghost" className="!rounded-xl !text-xs" onClick={() => window.alert('Edit job')}>
                Edit
              </Button>
              <Button 
                variant="ghost" 
                className="!rounded-xl !px-3 !py-2 !text-xs text-red-300 hover:text-red-200"
                onClick={() => handleDelete(job.id)}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
