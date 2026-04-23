## Job Management Feature TODO

**Approved Plan Progress:**

### 1. Update mock.ts ✅ [PENDING TOOL CONFIRM]
- Define `Job` type: `{ id: string, title: string, description: string, location?: string, applicants?: number, status: 'Open' | 'Paused', createdAt?: string }`
- Add `description` to each mockJob (e.g., "Design AI-powered hiring interfaces for global teams.")
- Keep existing mockJobs structure.

### 2. Update JobsPage.tsx ✅ [PENDING]
- Add imports: `useState`, `Input`, `Job` type.
- State: `jobs: Job[]` init from `mockJobs`, `showForm: boolean`, `formData: {title: string, description: string}`.
- Form: Controlled Inputs, validation (trim() non-empty), submit → newJob (unique id: `Date.now().toString()`), prepend `[newJob, ...jobs]`, reset/hide.
- List: `key={job.id}`, show description below location.
- Delete: ghost Button per job, `filter(id !== job.id)`, optional confirm.
- Keep all existing styling/layout.

### 3. Update TODO-Dashboard.md ✅ [PENDING]
- Add "Jobs Management" section with checklist.

### 4. Test
- `cd client && npm run dev`
- `/dashboard/jobs`: Create valid/invalid job, verify prepend/desc/delete.
- No layout breaks, dark/blue glow intact.

**Current: 3/4** (mock.ts, JobsPage updated)

### 4. Test
- `cd client && npm run dev`
- `/dashboard/jobs`: Create valid/invalid job (alert on empty), verify prepend + description.
- Delete job (confirm dialog), verify removal.
- Check styling/layout/dark theme/blue glow unchanged.

### 5. Final TODO-Dashboard.md update & completion
