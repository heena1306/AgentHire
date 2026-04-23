import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Input } from '../ui/Input'
import { fadeInUp } from '../lib/motion'

export function ContactPage() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/90">Contact</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Start hiring with AI today</h1>
          <p className="mt-4 text-sm text-white/55 md:text-base">
            Tell us about your team — we’ll follow up with a concise plan. Same glass look, no noise.
          </p>
        </motion.div>

        <motion.div variants={fadeInUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-10">
          <Card>
            <form className="space-y-4" onSubmit={onSubmit}>
              <Input label="Name" placeholder="Your name" required />
              <Input label="Work email" type="email" placeholder="you@company.com" required />
              <label className="block w-full space-y-2">
                <span className="text-xs font-medium uppercase tracking-wide text-white/45">Message</span>
                <textarea
                  className="min-h-[120px] w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="How can we help?"
                  required
                />
              </label>
              <Button type="submit" variant="gradient" className="w-full !rounded-2xl !py-3 !text-sm">
                {sent ? 'Received — we’ll be in touch' : 'Send message'}
              </Button>
            </form>
            <p className="mt-6 text-center text-xs text-white/45">
              Or email{' '}
              <a href="mailto:hello@agenthire.ai" className="text-primary hover:text-sky-200">
                hello@agenthire.ai
              </a>
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
