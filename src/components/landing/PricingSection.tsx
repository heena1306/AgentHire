import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { fadeInUp, staggerContainer } from '../../lib/motion'

const tiers = [
  {
    name: 'Starter',
    price: '$49',
    cadence: '/seat/mo',
    blurb: 'For lean teams validating AI hiring workflows.',
    perks: ['2 active jobs', '500 AI screens', 'Email support'],
  },
  {
    name: 'Growth',
    price: '$129',
    cadence: '/seat/mo',
    blurb: 'For scaling teams that need depth, analytics, and SLAs.',
    perks: ['Unlimited jobs', 'Priority models', 'SOC2-ready controls', 'Dedicated CSM'],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: '',
    blurb: 'Global programs with custom models, VPC, and audit trails.',
    perks: ['Custom contracts', 'VPC deploy', '24/7 support'],
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/90">Pricing</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Plans with luminous clarity</h2>
          <p className="mt-4 text-sm text-white/55 md:text-base">
            Transparent tiers — upgrade when your pipeline glows hotter.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {tiers.map((t) => (
            <motion.div key={t.name} variants={fadeInUp}>
              <Card
                className={
                  t.highlight
                    ? 'border-[#3B82F6]/50 shadow-[0_0_70px_rgba(59,130,246,0.5)]'
                    : ''
                }
              >
                {t.highlight ? (
                  <div className="mb-4 inline-flex rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-sky-100">
                    Most popular
                  </div>
                ) : null}
                <h3 className="text-lg font-semibold text-white">{t.name}</h3>
                <p className="mt-2 text-sm text-white/55">{t.blurb}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">{t.price}</span>
                  <span className="text-sm text-white/45">{t.cadence}</span>
                </div>
                <ul className="mt-6 space-y-2 text-sm text-white/65">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-accent shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink
                    to="/signup"
                    variant={t.highlight ? 'primary' : 'glass'}
                    className="w-full justify-center rounded-xl py-3 text-sm"
                  >
                    {t.name === 'Enterprise' ? 'Talk to sales' : 'Start trial'}
                  </ButtonLink>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-8 text-center text-xs text-white/40">
          Need procurement docs?{' '}
          <Link to="/#docs" className="text-primary hover:text-sky-200">
            Visit the docs hub
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
