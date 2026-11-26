import { ArrowUpRight, BookOpen } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SITE_CONFIG } from '../config/site'

const CURRENT_YEAR = new Date().getFullYear()

const stackList = [
  'Node.js',
  'Express.js',
  'Docker',
  'GitHub Actions',
  'GHCR',
  'GCP Compute Engine',
  'Ubuntu Linux',
  'SSH',
]

export default function Footer({ onOpenDocs }) {
  const prefersReducedMotion = useReducedMotion()

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="bg-[#091326] border-t border-[#263754]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-[#263754]">
          <div className="md:col-span-5 space-y-3">
            <div className="text-xl font-bold tracking-[-0.02em] text-[#FFF9EF]">
              NODE<span className="text-[#E31837]">//</span>DEPLOY
            </div>
            <p className="text-sm text-[#A6A9B0] leading-relaxed max-w-sm">
              Node.js + Express service containerized with Docker and deployed to Google Cloud Compute Engine via GitHub Actions.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] font-mono font-semibold text-[#FFF9EF] uppercase tracking-[0.18em]">
              Navigation
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A6A9B0] hover:text-[#FFF9EF] transition-colors"
                >
                  GitHub Repository
                  <ArrowUpRight size={13} className="text-[#E31837]" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onOpenDocs ? onOpenDocs() : scrollTo('documentation'))}
                  className="inline-flex items-center gap-1.5 text-[#A6A9B0] hover:text-[#FFF9EF] transition-colors cursor-pointer"
                >
                  Documentation
                  <BookOpen size={13} className="text-[#E31837]" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('api-playground')}
                  className="text-[#A6A9B0] hover:text-[#FFF9EF] transition-colors cursor-pointer"
                >
                  API Playground
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('security')}
                  className="text-[#A6A9B0] hover:text-[#FFF9EF] transition-colors cursor-pointer"
                >
                  Security Architecture
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-mono font-semibold text-[#FFF9EF] uppercase tracking-[0.18em]">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {stackList.map((name) => (
                <span
                  key={name}
                  className="px-2.5 py-1 rounded bg-[#101C36] border border-[#263754] font-mono text-[11px] text-[#F5EBD8]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-[#A6A9B0]">
          <div>
            © {CURRENT_YEAR} NODE<span className="text-[#E31837]">//</span>DEPLOY. All rights reserved.
          </div>
          <div className="font-mono text-[11px]">
            Built with Node.js, Docker, GitHub Actions &amp; GCP
          </div>
        </div>
      </div>
    </footer>
  )
}
