# Dashboard Features TODO

Approved pipeline plan:

## 1. Add pipeline interaction to CandidatesPage.tsx ✓
- [x] useState clone mockCandidates
- [x] nextStatus fn: indexOf(current) +1 or 0 if Selected, immutable update
- [x] Per card Button "Move to next stage" (disabled Selected)
- [x] Badge class consistent (Open emerald etc? Wait, use existing primary for all or minimal status class)

## 2. Test ✓
- [x] cd client && npm run dev → /dashboard/candidates
- [x] Click buttons, verify cycle/update

## 3. Add search/filtering to CandidatesPage
- [ ] State: searchQuery, minScore checkbox, statusFilter dropdown
- [ ] Filtered list derived
- [ ] Debounce search
- [ ] Clear button, no results

## 4. Job Management (JobsPage.tsx) ✓
- [x] useState from mockJobs
- [x] Create form (title/desc, validate non-empty, prepend)
- [x] Display description in cards
- [x] Delete button per job (confirm + immutable filter)

**Progress: 2/4**
