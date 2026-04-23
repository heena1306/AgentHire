import { HeroSection } from '../components/landing/HeroSection'
import { FeaturesSection } from '../components/landing/FeaturesSection'
import { HowItWorksSection } from '../components/landing/HowItWorksSection'
import { DashboardPreviewSection } from '../components/landing/DashboardPreviewSection'
import { PricingSection } from '../components/landing/PricingSection'
import { DocsSection } from '../components/landing/DocsSection'
import { CtaSection } from '../components/landing/CtaSection'

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DashboardPreviewSection />
      <PricingSection />
      <DocsSection />
      <CtaSection />
    </>
  )
}
