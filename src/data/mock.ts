export type Job = {
  id: string
  title: string
  description: string
  location: string
  applicants: number
  status: 'Open' | 'Paused'
  createdAt: string
}

export type Candidate = {
  id: string
  name: string
  role: string
  match: number
  stage: string
  location: string
}

export const mockCandidates: Candidate[] = [
  { id: '1', name: 'Maya Chen', role: 'Product Designer', match: 94, stage: 'Panel', location: 'Berlin' },
  { id: '2', name: 'Jordan Lee', role: 'Full-stack Engineer', match: 91, stage: 'AI Interview', location: 'Toronto' },
  { id: '3', name: 'Samira Patel', role: 'Forward Deployed Engineer', match: 88, stage: 'Recruiter screen', location: 'London' },
  { id: '4', name: 'Noah Williams', role: 'Data Scientist', match: 84, stage: 'Applied', location: 'Austin' },
  { id: '5', name: 'Elena Rossi', role: 'Product Manager', match: 82, stage: 'Offer', location: 'Milan' },
]

export const mockJobs: Job[] = [
  { 
    id: 'j1', 
    title: 'Senior Product Designer', 
    description: 'Design intuitive AI-powered hiring interfaces for global engineering teams.',
    location: 'Remote · EU', 
    applicants: 142, 
    status: 'Open',
    createdAt: new Date('2024-10-01').toISOString()
  },
  { 
    id: 'j2', 
    title: 'Staff Backend Engineer', 
    description: 'Build scalable matching algorithms and job recommendation systems using TypeScript and AI.',
    location: 'NYC / Hybrid', 
    applicants: 96, 
    status: 'Open',
    createdAt: new Date('2024-10-05').toISOString()
  },
  { 
    id: 'j3', 
    title: 'Applied AI Researcher', 
    description: 'Research novel ranking algorithms for candidate-job matching at scale.',
    location: 'Remote · Global', 
    applicants: 58, 
    status: 'Paused',
    createdAt: new Date('2024-10-10').toISOString()
  },
]

export const mockActivity = [
  { t: '2m ago', text: 'AI advanced 12 candidates for Senior Product Designer' },
  { t: '18m ago', text: 'New job published: Staff Backend Engineer' },
  { t: '1h ago', text: 'Analytics export generated for leadership review' },
]
