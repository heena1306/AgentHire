## Dashboard Enhancement TODO

**Approved Plan - Steps:**

### 1. Create DashboardContext.tsx ✅ [PENDING]
- Context: candidates/jobs state, updateCandidateStatus(id, stage), shortlistCandidate(id, toggle), addJob, updateJob(id, data), deleteJob(id)
- Providers wrap DashboardLayout children.

### 2. Enhance CandidatesPage [PENDING]
- Connect context for candidates/nextStage → updateCandidateStatus
- Add Shortlist toggle button.

### 3. Enhance CandidateProfilePage [PENDING]
- useContext/useParams get candidate
- Actions: move stage, shortlist (context calls)
- Handle not found.

### 4. JobsPage Edit modal [PENDING]
- Connect context
- Toggle edit modal with form prefill current job
- Save → updateJob

### 5. Create JobsDetailPage.tsx [PENDING]
- /dashboard/jobs/:id
- Job details from context
- Edit/Delete actions.

### 6. Micro-interactions [PENDING]
- Cards: hover scale-1.01 shadow glow.
- Buttons: transition active:scale-0.97

### 7. AIRecommendations/Interviews actions [PENDING]
- AI: Shortlist/Pipeline buttons (context)
- Interviews: Reschedule/Cancel (mock state)

**Current: 2/7** (DashboardContext + CandidatesPage context integration)



