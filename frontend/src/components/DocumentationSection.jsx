import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Terminal, Container, CloudCog, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionHeader from './ui/SectionHeader'
import MagneticButton from './ui/MagneticButton'

const tabs = [
  {
    id: 'api',
    label: 'API Specification',
    icon: Terminal,
    title: 'HTTP Endpoints & Environment Contract',
    summary:
      'Express exposes a public root route and a Basic Auth protected secret route, alongside operational telemetry routes.',
    snippet: `GET /          -> 200 OK ("Hello, world!" or JSON via Accept header)\nGET /secret    -> 200 OK ({ authenticated: true, message }) | 401 Unauthorized\nGET /health    -> 200 OK ({ status: "healthy", uptime, timestamp })\nGET /api/status-> 200 OK ({ app, version, environment, port })`,
    envVars: ['PORT (default 3000)', 'USERNAME', 'PASSWORD', 'SECRET_MESSAGE'],
  },
  {
    id: 'docker',
    label: 'Docker Multi-Stage',
    icon: Container,
    title: 'Hardened Two-Stage Container Build',
    summary:
      'Stage 1 compiles the Vite + React SPA; Stage 2 copies only server.js, production dependencies, and dist/ as a non-root user.',
    snippet: `FROM node:20-alpine AS frontend-build\n# ... builds frontend/dist\n\nFROM node:20-alpine AS production\nRUN npm ci --omit=dev\nUSER appuser\nEXPOSE 3000\nCMD ["node", "server.js"]`,
    envVars: ['.env excluded via .dockerignore', 'Non-root appuser', 'Built-in HEALTHCHECK'],
  },
  {
    id: 'cicd',
    label: 'GitHub Actions & GCP',
    icon: CloudCog,
    title: 'Automated GHCR & Compute Engine Rollout',
    summary:
      'Every push to main builds and pushes to GitHub Container Registry, then deploys over SSH to an Ubuntu Compute Engine instance.',
    snippet: `on: push -> branches: [main]\n1. docker/login-action@v3 -> ghcr.io\n2. docker/build-push-action@v5 -> :latest & :<sha>\n3. appleboy/ssh-action@v1 -> GCP VM docker pull + restart\n4. curl -fsS http://127.0.0.1:3000/health`,
    envVars: ['GCP_HOST', 'GCP_USERNAME', 'GCP_SSH_KEY', 'APP_USERNAME / APP_PASSWORD'],
  },
]

export default function DocumentationSection({ onOpenDocs }) {
  const prefersReducedMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState('api')
  const current = tabs.find((t) => t.id === activeTab) || tabs[0]

  return (
    <section id="documentation" className="py-20 md:py-28 relative bg-[#091326]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Documentation"
          title="Technical Reference & Runbook"
          subtitle="Clear specifications for local setup, containerization, and GCP Compute Engine deployment."
        />

        <div className="rounded-2xl border border-[#263754] bg-[#101C36] overflow-hidden">
          {/* Tab Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-b border-[#263754] bg-[#091326]/60">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Documentation topics">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const isSelected = tab.id === activeTab
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                      isSelected ? 'text-[#FFF9EF]' : 'text-[#A6A9B0] hover:text-[#F5EBD8]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="docs-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#263754] border border-[#E31837]/50"
                        aria-hidden="true"
                      />
                    )}
                    <Icon size={15} className="relative z-10 text-[#E31837]" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            <MagneticButton
              type="button"
              onClick={onOpenDocs}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#E31837] text-[#FFF9EF] text-xs font-semibold hover:bg-[#c81530] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
            >
              <BookOpen size={14} />
              Open Full Setup Drawer
              <ArrowUpRight size={14} />
            </MagneticButton>
          </div>

          {/* Tab Panel */}
          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="grid lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="text-xl font-bold text-[#FFF9EF]">{current.title}</h3>
                  <p className="text-sm text-[#A6A9B0] leading-relaxed">{current.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {current.envVars.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-md bg-[#091326] border border-[#263754] font-mono text-xs text-[#F5EBD8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-xl border border-[#263754] bg-[#091326] p-5">
                  <pre className="text-xs sm:text-sm font-mono text-[#F5EBD8] whitespace-pre-wrap break-words leading-relaxed">
                    {current.snippet}
                  </pre>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
