import { motion } from 'framer-motion'
import { ExternalLink, BookOpen } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SITE_CONFIG } from '../config/site'
import {
  NodeJsLogo,
  ExpressLogo,
  DockerLogo,
  GitHubActionsLogo,
  GcpLogo,
  UbuntuLogo,
} from './ui/BrandLogos'

const CURRENT_YEAR = new Date().getFullYear()

const stackBadges = [
  { name: 'Node.js', icon: NodeJsLogo },
  { name: 'Express.js', icon: ExpressLogo },
  { name: 'Docker', icon: DockerLogo },
  { name: 'GitHub Actions', icon: GitHubActionsLogo },
  { name: 'Google Cloud', icon: GcpLogo },
  { name: 'Ubuntu Linux', icon: UbuntuLogo },
]

export default function Footer({ onOpenDocs }) {
  const prefersReducedMotion = useReducedMotion()

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="bg-[#091326] border-t border-[#263754]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          {/* Project Identity */}
          <div className="md:col-span-5 space-y-3">
            <div className="text-2xl font-bold tracking-tight text-[#FFF9EF]">
              NODE<span className="text-[#E31837]">//</span>DEPLOY
            </div>
            <p className="text-sm text-[#A6A9B0] leading-relaxed max-w-sm">
              Production-minded Node.js service packaged with multi-stage Docker builds, automated via GitHub Actions, and deployed on Google Cloud Compute Engine.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-[#FFF9EF] uppercase tracking-[0.18em]">
              Project Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#A6A9B0] hover:text-[#FFF9EF] transition-colors"
                >
                  GitHub Repository
                  <ExternalLink size={13} className="text-[#E31837]" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onOpenDocs ? onOpenDocs() : scrollTo('documentation'))}
                  className="inline-flex items-center gap-2 text-[#A6A9B0] hover:text-[#FFF9EF] transition-colors cursor-pointer"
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

          {/* Technology Stack */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-[#FFF9EF] uppercase tracking-[0.18em]">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {stackBadges.map((item) => {
                const Icon = item.icon
                return (
                  <motion.span
                    key={item.name}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#101C36] border border-[#263754] text-xs text-[#F5EBD8]"
                  >
                    <Icon className="w-4 h-4 text-[#E31837]" />
                    {item.name}
                  </motion.span>
                )
              })}
            </div>
          </div>
        </div>

        <div className="h-px bg-[#263754] mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A6A9B0]">
          <div>
            © {CURRENT_YEAR} NODE<span className="text-[#E31837]">//</span>DEPLOY. All rights reserved.
          </div>
          <div className="font-mono text-[11px]">
            Express.js · Docker · GitHub Actions · GCP Compute Engine
          </div>
        </div>
      </div>
    </footer>
  )
}
