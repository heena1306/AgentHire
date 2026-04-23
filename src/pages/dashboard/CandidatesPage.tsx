import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'
import { Input } from '../../ui/Input'
import { useDashboard } from '../../lib/DashboardContext'
import { showToast } from '../../lib/toast'

const stages = ["Applied", "Screening", "Interview", "Selected"] as const
type Stage = typeof stages[number]

function useDebounce(value: string, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

function ResumeUploadCard() {
  const [uploadResult, setUploadResult] = useState<null | { score: number; explanation: string; fileName: string; fileSize: string }>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  const validateAndProcessFile = (file: File) => {
    setError(null)
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Only PDF files are allowed')
      showToast('Only PDF files are allowed', 'error')
      return
    }

    setIsUploading(true)
    setUploadResult(null)

    setTimeout(() => {
      const score = 70 + Math.floor(Math.random() * 26)
      const explanations = [
        'Excellent fit for engineering roles with strong system design skills',
        'Strong product/design background with user research experience',
        'Great cultural fit with high technical score and leadership potential'
      ]
      const explanation = explanations[Math.floor(Math.random() * 3)]
      
      setUploadResult({ 
        score, 
        explanation, 
        fileName: file.name, 
        fileSize: formatFileSize(file.size) 
      })
      setIsUploading(false)
      showToast(`Resume analyzed: ${score}% match`, 'success')
    }, 1500)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    validateAndProcessFile(file)
    e.target.value = ''
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const file = e.dataTransfer.files?.[0]
    if (file) validateAndProcessFile(file)
  }

  const resetUpload = () => {
    setUploadResult(null)
    setIsUploading(false)
    setError(null)
  }

  return (
    <Card className="p-6">
      {!uploadResult ? (
        <div className="space-y-3 text-center">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-blue-500/10 p-3">
            <svg className="h-6 w-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white">Upload Resume</h3>
          <p className="text-sm text-white/60 max-w-md mx-auto">
            {isMobile 
              ? 'Tap to upload a PDF and get instant AI match score' 
              : 'Drop a resume PDF and get instant AI match score across your open roles'}
          </p>
          
          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-200">
              {error}
            </div>
          )}
          
          {isUploading ? (
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-center gap-3">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-blue-400" />
                <p className="text-sm text-white/70">Analyzing resume with AI...</p>
              </div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-primary to-blue-400 animate-pulse" />
              </div>
            </div>
          ) : (
            <div 
              className={`flex flex-col gap-3 pt-4 ${!isMobile ? 'sm:flex-row' : ''}`}
              onDragEnter={!isMobile ? handleDrag : undefined}
              onDragOver={!isMobile ? handleDrag : undefined}
              onDragLeave={!isMobile ? handleDrag : undefined}
              onDrop={!isMobile ? handleDrop : undefined}
            >
              <label className={`flex-1 cursor-pointer ${dragActive ? 'scale-[1.02]' : ''} transition-transform`}>
                <input
                  type="file"
                  accept="application/pdf"
                  className="sr-only"
                  onChange={handleFileChange}
                />
                <div className={`glass-panel border-2 border-dashed h-12 rounded-2xl flex items-center justify-center text-sm font-medium transition-all ${
                  dragActive 
                    ? 'border-blue-400/60 bg-blue-500/10 text-white' 
                    : 'border-white/20 text-white/70 hover:border-blue-400/50 hover:bg-blue-500/5'
                }`}>
                  {isMobile ? (
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                      </svg>
                      Tap to upload PDF
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      {dragActive ? 'Drop PDF here' : 'Choose PDF or drag & drop'}
                    </span>
                  )}
                </div>
              </label>
              {!isMobile && (
                <Button variant="primary" className="!px-6" disabled>
                  Drag &amp; Drop
                </Button>
              )}
            </div>
          )}
          <p className="text-xs text-white/40">Upload PDF from your device</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 p-2.5">
                <svg className="h-5 w-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">AI Match Result</h3>
                <p className="text-sm text-white/50">{uploadResult.fileName} · {uploadResult.fileSize}</p>
              </div>
            </div>
            <Button variant="ghost" className="!text-xs" onClick={resetUpload}>
              Remove
            </Button>
          </div>
          
          <div className="flex items-center gap-6 rounded-2xl border border-white/10 bg-black/25 p-6">
            <div className="text-center">
              <p className="text-xs uppercase tracking-wide text-white/40">Match Score</p>
              <p className={`mt-1 text-4xl font-extrabold ${
                uploadResult.score >= 85 ? 'text-emerald-300' : 
                uploadResult.score >= 75 ? 'text-yellow-300' : 'text-orange-300'
              }`}>
                {uploadResult.score}%
              </p>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="flex-1">
              <p className="text-sm font-medium text-white">AI Analysis</p>
              <p className="mt-1 text-sm text-white/60">{uploadResult.explanation}</p>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}

export function CandidatesPage() {
  const { candidates, updateCandidateStatus } = useDashboard()
  const [searchQuery, setSearchQuery] = useState('')
  const [minScore, setMinScore] = useState<number | null>(null)
  const [statusFilter, setStatusFilter] = useState('All')

  const nextStage = (id: string) => {
    const currentIndex = stages.indexOf(candidates.find(c => c.id === id)?.stage as Stage || -1)
    if (currentIndex === -1 || currentIndex === stages.length - 1) return
    const nextStageName = stages[currentIndex + 1]
    updateCandidateStatus(id, nextStageName)
    showToast(`Candidate moved to ${nextStageName}`, 'success')
  }

  const debouncedSearch = useDebounce(searchQuery, 200)

  const filteredCandidates = useMemo(() => {
    return candidates.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      const matchesScore = minScore === null || c.match >= minScore
      const matchesStatus = statusFilter === 'All' || c.stage === statusFilter
      return matchesSearch && matchesScore && matchesStatus
    })
  }, [candidates, debouncedSearch, minScore, statusFilter])

  const clearFilters = () => {
    setSearchQuery('')
    setMinScore(null)
    setStatusFilter('All')
  }

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Candidates</h2>
        <p className="mt-1 text-sm text-white/55">Match scores are explainable — click a profile to preview.</p>
      </div>

      <ResumeUploadCard />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-6">
        <Input
          label=""
          placeholder="Search candidates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-md flex-1"
        />
        <div className="flex flex-wrap gap-2">
          <label className="flex items-center gap-2 text-sm text-white/70">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-white/20 bg-black/20 backdrop-blur focus:ring-primary/30 checked:bg-primary/80 checked:text-white"
              checked={minScore !== null}
              onChange={(e) => setMinScore(e.target.checked ? 80 : null)}
            />
            {"Score > 80"}
          </label>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-blue-500/20 bg-[#0B1A3A]/60 px-3 py-2 text-sm backdrop-blur-md text-white focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/50 hover:bg-blue-500/10 appearance-none bg-no-repeat bg-right cursor-pointer"
          >
            <option className="bg-[#0B1A3A]/60 text-white hover:bg-blue-500/10">All</option>
            {stages.map(s => (
              <option key={s} value={s} className="bg-[#0B1A3A]/60 text-white hover:bg-blue-500/10">
                {s}
              </option>
            ))}
          </select>

          <Button variant="ghost" onClick={clearFilters} className="!px-3 !py-1.5 !text-xs">
            Clear
          </Button>
        </div>
      </div>

      {filteredCandidates.length === 0 ? (
        <Card className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-white/20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <p className="text-white/40 mb-2">No candidates match your filters</p>
          <p className="text-sm text-white/30 mb-4">Try adjusting your search criteria</p>
          <Button variant="ghost" onClick={clearFilters} className="!text-xs">
            Clear all filters
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredCandidates.map((c) => (
            <Link key={c.id} to={`/dashboard/candidates/${c.id}`} className="block outline-none focus-visible:ring-2 focus-visible:ring-primary/70">
              <Card className="transition hover:border-primary/35">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold text-white">{c.name}</h3>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                        c.stage === 'Selected' 
                          ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200' 
                          : 'border-white/10 bg-white/[0.04] text-white/55'
                      }`}>
                        {c.stage}
                      </span>
                    </div>
                    <p className="text-sm text-white/50">
                      {c.role} · {c.location}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-wide text-white/40">Match</p>
                      <p className="bg-gradient-to-r from-primary to-sky-200 bg-clip-text text-3xl font-extrabold text-transparent">
                        {c.match}%
                      </p>
                    </div>
                    <div className="h-12 w-px bg-white/10" />

                    <Button 
                      variant="ghost" 
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        nextStage(c.id)
                      }}
                      disabled={stages.indexOf(c.stage as Stage) === stages.length - 1}
                      className="!text-xs"
                    >
                      Move to next stage
                    </Button>
                    <Button
                      variant="ghost"
                      className="!text-xs bg-yellow-500/10 hover:bg-yellow-500/20 border-yellow-500/30 text-yellow-200"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        const { shortlistCandidate } = useDashboard()
                        shortlistCandidate(c.id, !c.shortlisted)
                        showToast(c.shortlisted ? 'Removed from shortlist' : 'Candidate shortlisted', 'success')
                      }}
                    >
                      {c.shortlisted ? 'Shortlisted' : 'Shortlist'}
                    </Button>

                    <span className="text-sm font-semibold text-primary">View →</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

