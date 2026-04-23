import { motion, AnimatePresence } from 'framer-motion'
import { useMemo, useState } from 'react'

const snippets = [
  'Strong fit for senior IC track: repeated ownership of ambiguous 0→1 scopes, crisp written communication, and measurable lift on activation (+18% in last role).',
  'Consider a panel on system design depth — resume signals breadth; live exercise will validate tradeoff quality under latency constraints.',
  'Diversity signal: candidate referrals skew homogenous; widen sourcing to under-indexed communities to improve slate balance without lowering bar.',
  'Interview risk: employment gaps align with documented parental leave; recommend neutral probing on recent shipped work instead.',
]

export function AISuggestionButton({ className = '' }: { className?: string }) {
  const [text, setText] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const output = useMemo(() => text, [text])

  const onClick = async () => {
    setBusy(true)
    setText(null)
    await new Promise((r) => window.setTimeout(r, 520))
    setText(snippets[Math.floor(Math.random() * snippets.length)] ?? snippets[0])
    setBusy(false)
  }

  return (
    <div className={className}>
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-gradient-to-r from-primary/20 via-sky-400/15 to-accent/20 px-4 py-2 text-xs font-semibold text-sky-100 shadow-[0_0_28px_-8px_rgba(59,130,246,0.65)] backdrop-blur-md disabled:opacity-60"
      >
        <span aria-hidden>✨</span>
        {busy ? 'Thinking…' : 'AI Suggestion'}
      </motion.button>

      <AnimatePresence>
        {output ? (
          <motion.div
            key={output}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25 }}
            className="mt-3 rounded-2xl border border-white/10 bg-black/35 p-4 text-sm leading-relaxed text-white/70 shadow-[0_0_30px_-12px_rgba(59,130,246,0.35)] backdrop-blur-md"
          >
            {output}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
