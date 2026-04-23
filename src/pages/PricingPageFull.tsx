import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../ui/Button'
import { Card } from '../ui/Card'
import { fadeInUp, staggerContainer } from '../lib/motion'

const plans = [
  {
    name: 'Free',
    price: '$0',
    cadence: '/mo',
    blurb: 'Explore AI screening on a small pipeline.',
    perks: ['1 active job', '50 AI screens / mo', 'Email support'],
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$129',
    cadence: '/seat/mo',
    blurb: 'For teams running continuous hiring with analytics.',
    perks: ['Unlimited jobs', 'Priority models', 'SOC2-ready controls', 'Slack + ATS hooks'],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: '',
    blurb: 'Global programs with VPC, audit trails, and custom models.',
    perks: ['Dedicated success', 'VPC deploy', '24/7 support', 'Custom contracts'],
    highlight: false,
  },
]

export function PricingPageFull() {
  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/90">Pricing</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Simple tiers, serious depth</h1>
          <p className="mt-4 text-sm text-white/55 md:text-base">Glass cards, soft glow — same system as the rest of AgentHire.</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {plans.map((p) => (
            <motion.div key={p.name} variants={fadeInUp}>
              <Card
                className={
                  p.highlight
                    ? 'border-primary/40 shadow-[0_0_50px_-14px_rgba(59,130,246,0.45)]'
                    : ''
                }
              >
                {p.highlight ? (
                  <div className="mb-3 inline-flex rounded-full border border-primary/35 bg-primary/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-sky-100">
                    Most popular
                  </div>
                ) : null}
                <h2 className="text-lg font-semibold text-white">{p.name}</h2>
                <p className="mt-2 text-sm text-white/55">{p.blurb}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">{p.price}</span>
                  <span className="text-sm text-white/45">{p.cadence}</span>
                </div>
                <ul className="mt-6 space-y-2 text-sm text-white/65">
                  {p.perks.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink
                    to="/signup"
                    variant={p.highlight ? 'primary' : 'glass'}
                    className="w-full !justify-center !rounded-xl !py-3 !text-sm"
                  >
                    {p.name === 'Enterprise' ? 'Contact sales' : 'Start trial'}
                  </ButtonLink>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-10 text-center text-xs text-white/40">
          Questions? <Link to="/contact" className="text-primary hover:text-sky-200">Talk to us</Link>
        </p>
      </div>
    </div>
  )
}
