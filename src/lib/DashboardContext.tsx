import { createContext, useContext, useState, useMemo, type ReactNode } from 'react'
import { showToast } from './toast'
import { mockCandidates } from '../data/mock'
import { mockJobs } from '../data/mock'

export type Activity = {
  type: 'applied' | 'moved_stage' | 'shortlisted'
  to?: string
  timestamp: string
}

export type Candidate = {
  id: string
  name: string
  role: string
  match: number
  stage: string
  location: string
  shortlisted?: boolean
  activity: Activity[]
}

export type Job = {
  id: string
  title: string
  description: string
  location: string
  applicants: number
  status: 'Open' | 'Paused'
  createdAt: string
}

interface DashboardContextType {
  candidates: Candidate[]
  jobs: Job[]
  updateCandidateStatus: (id: string, stage: string) => void
  shortlistCandidate: (id: string, shortlisted: boolean) => void
  addJob: (job: Omit<Job, 'id' | 'createdAt'>) => string
  updateJob: (id: string, updates: Partial<Job>) => void
  deleteJob: (id: string) => void
}

const DashboardContext = createContext<DashboardContextType | null>(null)

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates.map(c => ({ ...c, shortlisted: false, activity: [{ type: 'applied', timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() }] })))
  const [jobs, setJobs] = useState<Job[]>(mockJobs)

  const updateCandidateStatus = (id: string, stage: string) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          stage,
          activity: [...c.activity, { type: 'moved_stage', to: stage, timestamp: new Date().toISOString() }]
        }
      }
      return c
    }))
    showToast(`Candidate moved to ${stage}`, 'success')
  }


  const shortlistCandidate = (id: string, shortlisted: boolean) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          shortlisted,
          activity: [...c.activity, { type: 'shortlisted', timestamp: new Date().toISOString() }]
        }
      }
      return c
    }))
    showToast(shortlisted ? 'Candidate shortlisted' : 'Candidate removed from shortlist', 'success')
  }

  const addJob = (jobData: Omit<Job, 'id' | 'createdAt'>) => {
    const newJob: Job = {
      ...jobData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    setJobs(prev => [newJob, ...prev])
    return newJob.id
  }

  const updateJob = (id: string, updates: Partial<Job>) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, ...updates } : j))
  }

  const deleteJob = (id: string) => {
    setJobs(prev => prev.filter(j => j.id !== id))
  }

  const value = useMemo(() => ({
    candidates,
    jobs,
    updateCandidateStatus,
    shortlistCandidate,
    addJob,
    updateJob,
    deleteJob
  }), [candidates, jobs])

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  )
}

export const useDashboard = () => {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }
  return context
}

