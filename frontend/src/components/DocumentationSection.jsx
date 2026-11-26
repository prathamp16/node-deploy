import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Terminal, Container, CloudCog, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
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
    <section id="documentation" className="py-20 md:py-28 bg-[#091326]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#E31837] font-semibold mb-3">
              07 — Documentation
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#FFF9EF] mb-3">
              Technical Reference &amp; Runbook
            </h2>
            <p className="text-sm sm:text-base text-[#A6A9B0] leading-relaxed">
              Specifications for local development, Docker builds, and GCP Compute Engine deployment.
            </p>
          </div>

          <MagneticButton
            type="button"
            onClick={onOpenDocs}
            className="inline-flex self-start items-center gap-2 px-4 py-2.5 rounded-md bg-[#E31837] text-[#FFF9EF] text-xs font-semibold hover:bg-[#c81530] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
          >
            <BookOpen size={14} />
            Open Full Setup Drawer
            <ArrowUpRight size={14} />
          </MagneticButton>
        </div>

        <div className="rounded-lg border border-[#263754] bg-[#101C36] overflow-hidden">
          <div
            className="flex flex-wrap gap-1 px-4 py-3 border-b border-[#263754] bg-[#091326]/70"
            role="tablist"
            aria-label="Documentation topics"
          >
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
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                    isSelected ? 'text-[#FFF9EF]' : 'text-[#A6A9B0] hover:text-[#F5EBD8]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="docs-tab-pill"
                      transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-md bg-[#263754] border border-[#E31837]/50"
                      aria-hidden="true"
                    />
                  )}
                  <Icon size={14} className="relative z-10 text-[#E31837]" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>

          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="grid lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="text-lg font-bold text-[#FFF9EF]">{current.title}</h3>
                  <p className="text-sm text-[#A6A9B0] leading-relaxed">{current.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {current.envVars.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-[#091326] border border-[#263754] font-mono text-xs text-[#F5EBD8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-md border border-[#263754] bg-[#091326] p-5">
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
