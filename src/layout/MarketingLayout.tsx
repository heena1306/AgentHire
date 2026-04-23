import { Outlet } from 'react-router-dom'
import { AppBackground } from './AppBackground'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'

export function MarketingLayout() {
  return (
    <>
      <AppBackground />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  )
}
