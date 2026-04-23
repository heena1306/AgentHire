import { Link } from 'react-router-dom'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 py-12 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="max-w-sm space-y-3">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="font-semibold text-white">AgentHire</span>
          </div>
          <p className="text-sm leading-relaxed text-white/55">
            Automate hiring workflows, surface top talent, and move faster with AI-native screening
            and matching.
          </p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Product</p>
            <Link className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" to="/features">
              Features
              <span className="nav-underline-glow" />
            </Link>
            <Link className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" to="/pricing">
              Pricing
              <span className="nav-underline-glow" />
            </Link>
            <Link className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" to="/how-it-works">
              How it works
              <span className="nav-underline-glow" />
            </Link>
            <Link className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" to="/docs">
              Docs
              <span className="nav-underline-glow" />
            </Link>
            <Link className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" to="/dashboard">
              Dashboard
              <span className="nav-underline-glow" />
            </Link>
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Company</p>
            <a className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" href="#">
              Careers
              <span className="nav-underline-glow" />
            </a>
            <a className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" href="#">
              Blog
              <span className="nav-underline-glow" />
            </a>
            <Link className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" to="/contact">
              Contact
              <span className="nav-underline-glow" />
            </Link>
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Legal</p>
            <a className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" href="#">
              Privacy
              <span className="nav-underline-glow" />
            </a>
            <a className="nav-link relative block py-1 text-white/60 hover:text-white transition-colors" href="#">
              Terms
              <span className="nav-underline-glow" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs text-white/40 md:px-6">
        © {new Date().getFullYear()} AgentHire. All rights reserved.
      </div>
    </footer>
  )
}
