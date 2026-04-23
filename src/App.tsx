import { Navigate, Route, Routes } from 'react-router-dom'
import { MarketingLayout } from './layout/MarketingLayout'
import { DashboardLayout } from './layout/DashboardLayout'
import { LandingPage } from './pages/LandingPage'
import { AuthPage } from './pages/AuthPage'
import { DashboardOverview } from './pages/dashboard/DashboardOverview'
import { JobsPage } from './pages/dashboard/JobsPage'
import { CandidatesPage } from './pages/dashboard/CandidatesPage'
import { CandidateProfilePage } from './pages/dashboard/CandidateProfilePage'
import { AIRecommendationsPage } from './pages/dashboard/AIRecommendationsPage'
import { InterviewsPage } from './pages/dashboard/InterviewsPage'
import { AnalyticsPage } from './pages/dashboard/AnalyticsPage'
import { SettingsPage } from './pages/dashboard/SettingsPage'
import { FeaturesPage } from './pages/FeaturesPage'
import { HowItWorksPage } from './pages/HowItWorksPage'
import { PricingPageFull } from './pages/PricingPageFull'
import { DocsAboutPage } from './pages/DocsAboutPage'
import { ContactPage } from './pages/ContactPage'

import { ThemeProvider } from './lib/ThemeContext'
import { DashboardProvider } from './lib/DashboardContext'

export default function App() {
  return (
    <ThemeProvider>
      <DashboardProvider>
        <Routes>
          <Route element={<MarketingLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/pricing" element={<PricingPageFull />} />
            <Route path="/docs" element={<DocsAboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />

          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="jobs" element={<JobsPage />} />
            <Route path="candidates" element={<CandidatesPage />} />
            <Route path="candidates/:id" element={<CandidateProfilePage />} />
            <Route path="ai-recommendations" element={<AIRecommendationsPage />} />
            <Route path="interviews" element={<InterviewsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </DashboardProvider>
    </ThemeProvider>
  )
}
