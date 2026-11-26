import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Play, Pause, ArrowDown, FileCode2, ShieldCheck, ChevronRight } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionHeader from './ui/SectionHeader'
import {
  GitHubLogo,
  GitHubActionsLogo,
  DockerLogo,
  GhcrLogo,
  ComputeEngineLogo,
  NodeJsLogo,
} from './ui/BrandLogos'

const stages = [
  {
    step: '01',
    id: 'developer',
    label: 'Developer',
    sub: 'Local Workstation',
    icon: Code2,
    artifact: 'Application code + Dockerfile + .dockerignore',
    security: '.env stays strictly local and excluded from Git',
    file: '.gitignore / .env.example',
    command: 'git add . && git commit -m "release: update service" && git push origin main',
    description:
      'Changes to the Express API or React interface are validated locally using .env variables that never leave the workstation.',
  },
  {
    step: '02',
    id: 'github-repo',
    label: 'GitHub Repository',
    sub: 'Source Control & Secrets',
    icon: GitHubLogo,
    artifact: 'main branch commit SHA',
    security: 'Encrypted GitHub Actions Secrets vault',
    file: 'Repository Settings → Secrets',
    command: 'push -> refs/heads/main (triggers CI/CD workflow)',
    description:
      'Receives commits on main and stores GCP_HOST, GCP_USERNAME, GCP_SSH_KEY, APP_USERNAME, APP_PASSWORD, and SECRET_MESSAGE securely.',
  },
  {
    step: '03',
    id: 'github-actions',
    label: 'GitHub Actions',
    sub: 'CI/CD Orchestrator',
    icon: GitHubActionsLogo,
    artifact: 'Build & Deploy workflow run',
    security: 'Least-privilege GITHUB_TOKEN & masked secrets',
    file: '.github/workflows/deploy.yml',
    command: 'jobs: build -> needs: [build] -> deploy',
    description:
      'Automated runner checks out the repository, authenticates with GHCR, sets up Docker Buildx caching, and orchestrates deployment.',
  },
  {
    step: '04',
    id: 'docker-build',
    label: 'Docker Build',
    sub: 'Multi-Stage Container',
    icon: DockerLogo,
    artifact: 'Hardened node:20-alpine image',
    security: '.dockerignore blocks .env; runs as non-root appuser',
    file: 'Dockerfile',
    command: 'docker buildx build --tag ghcr.io/<repo>:latest .',
    description:
      'Stage 1 compiles the Vite + React UI; Stage 2 installs production Express dependencies only and drops root privileges.',
  },
  {
    step: '05',
    id: 'ghcr',
    label: 'GitHub Container Registry',
    sub: 'Immutable Image Storage',
    icon: GhcrLogo,
    artifact: 'ghcr.io/<owner>/node-deploy:latest & :<sha>',
    security: 'Signed package permissions scoped to workflow',
    file: 'ghcr.io OCI Registry',
    command: 'docker push ghcr.io/<owner>/node-deploy:latest',
    description:
      'Stores versioned container artifacts tagged by commit SHA and latest for deterministic pulls and instant rollbacks.',
  },
  {
    step: '06',
    id: 'gcp-vm',
    label: 'Google Cloud Compute Engine',
    sub: 'Ubuntu Linux Host',
    icon: ComputeEngineLogo,
    artifact: 'Container runtime on Port 3000',
    security: 'Key-based SSH + runtime env injection only',
    file: 'appleboy/ssh-action@v1',
    command: 'docker pull "$IMAGE_TAG" && docker run -d -p 3000:3000 ...',
    description:
      'GitHub Actions connects via SSH private key to the GCP VM, pulls the fresh image, replaces the old container, and injects secrets at runtime.',
  },
  {
    step: '07',
    id: 'running-app',
    label: 'Running Node.js Application',
    sub: 'Production Runtime',
    icon: NodeJsLogo,
    artifact: 'Express HTTP Service + Static SPA',
    security: 'HTTP Basic Auth + constant-time credential verification',
    file: 'server.js',
    command: 'GET / -> 200 OK | GET /secret -> Basic Auth | GET /health -> healthy',
    description:
      'Serves the compiled React UI to browsers and exposes GET /, GET /secret, and GET /health cleanly from a single container.',
    isFinal: true,
  },
]

export default function Architecture() {
  const prefersReducedMotion = useReducedMotion()
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [autoPlay, setAutoPlay] = useState(!prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion || !autoPlay) return
    const timer = setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % stages.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [autoPlay, prefersReducedMotion])

  const activeStage = stages[selectedIdx]
  const ActiveIcon = activeStage.icon

  return (
    <section id="architecture" className="py-20 md:py-28 relative bg-[#101C36] border-y border-[#263754]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Architecture"
          title="From Local Commit to Cloud Runtime"
          subtitle="Interactive pipeline topology illustrating every build, registry, and deployment boundary."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left / Main Flow Column */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#A6A9B0]">
                Pipeline Execution Flow (7 Stages)
              </span>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#263754] bg-[#091326] text-xs font-mono text-[#F5EBD8] hover:border-[#E31837] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
              >
                {autoPlay ? <Pause size={12} className="text-[#E31837]" /> : <Play size={12} className="text-[#24B47E]" />}
                {autoPlay ? 'Pause Trace' : 'Auto Trace'}
              </button>
            </div>

            <div className="space-y-0">
              {stages.map((stage, i) => {
                const Icon = stage.icon
                const isSelected = i === selectedIdx
                const isLast = i === stages.length - 1

                return (
                  <div key={stage.id} className="flex flex-col items-stretch">
                    <motion.button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false)
                        setSelectedIdx(i)
                      }}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        delay: i * 0.06,
                        type: 'spring',
                        stiffness: 120,
                        damping: 22,
                      }}
                      className={`group relative w-full flex items-center justify-between gap-4 p-4 sm:px-5 sm:py-4 rounded-xl border text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                        isSelected
                          ? stage.isFinal
                            ? 'bg-[#091326] border-[#24B47E]'
                            : 'bg-[#091326] border-[#E31837]'
                          : 'bg-[#091326]/65 border-[#263754] hover:border-[#F5EBD8]/40'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? stage.isFinal
                                ? 'bg-[#24B47E] text-[#091326]'
                                : 'bg-[#E31837] text-[#FFF9EF]'
                              : 'bg-[#263754] text-[#F5EBD8]'
                          }`}
                        >
                          {stage.step}
                        </span>

                        <div
                          className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? stage.isFinal
                                ? 'border-[#24B47E]/40 bg-[#24B47E]/10 text-[#24B47E]'
                                : 'border-[#E31837]/40 bg-[#E31837]/10 text-[#E31837]'
                              : 'border-[#263754] bg-[#101C36] text-[#F5EBD8]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <div className="min-w-0">
                          <div className="font-semibold text-[#FFF9EF] text-sm sm:text-base truncate">
                            {stage.label}
                          </div>
                          <div className="text-xs text-[#A6A9B0] truncate">{stage.sub}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline-block text-[11px] font-mono text-[#A6A9B0] px-2.5 py-1 rounded bg-[#101C36] border border-[#263754]">
                          {stage.file}
                        </span>
                        <ChevronRight
                          size={16}
                          className={`transition-transform ${
                            isSelected ? 'text-[#E31837] translate-x-0.5' : 'text-[#A6A9B0]'
                          }`}
                        />
                      </div>
                    </motion.button>

                    {/* Animated Connector SVG with moving telemetry particle */}
                    {!isLast && (
                      <div className="flex items-center justify-center h-7 relative" aria-hidden="true">
                        <svg width="24" height="28" viewBox="0 0 24 28" className="overflow-visible">
                          <line
                            x1="12"
                            y1="0"
                            x2="12"
                            y2="28"
                            stroke="#263754"
                            strokeWidth="2"
                          />
                          <motion.line
                            x1="12"
                            y1="0"
                            x2="12"
                            y2="28"
                            stroke={i < selectedIdx ? '#E31837' : '#263754'}
                            strokeWidth="2"
                            strokeDasharray="4 4"
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : { strokeDashoffset: [0, -16] }
                            }
                            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                          />
                          {!prefersReducedMotion && (
                            <motion.circle
                              cx="12"
                              r="3"
                              fill={i === selectedIdx ? '#E31837' : '#F5EBD8'}
                              animate={{ cy: [2, 26], opacity: [0, 1, 1, 0] }}
                              transition={{
                                duration: 1.2,
                                delay: i * 0.15,
                                repeat: Infinity,
                                repeatDelay: 1.2,
                                ease: 'easeInOut',
                              }}
                            />
                          )}
                        </svg>
                        <ArrowDown size={11} className="sr-only" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Interactive Stage Telemetry Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-[#263754] bg-[#091326] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#263754] bg-[#101C36]/70">
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#A6A9B0]">
                  Stage Inspector
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[#E31837]/15 text-[#E31837] font-mono text-xs font-bold">
                  STAGE {activeStage.step} / 07
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 space-y-5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#101C36] border border-[#263754] flex items-center justify-center text-[#E31837]">
                      <ActiveIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#FFF9EF]">{activeStage.label}</h3>
                      <p className="text-xs font-mono text-[#A6A9B0]">{activeStage.sub}</p>
                    </div>
                  </div>

                  <p className="text-sm text-[#F5EBD8]/90 leading-relaxed">
                    {activeStage.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#101C36] border border-[#263754]">
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                        <FileCode2 size={13} className="text-[#E31837]" />
                        Output Artifact
                      </div>
                      <div className="text-sm font-medium text-[#FFF9EF]">
                        {activeStage.artifact}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#101C36] border border-[#263754]">
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                        <ShieldCheck size={13} className="text-[#24B47E]" />
                        Security Boundary
                      </div>
                      <div className="text-sm font-medium text-[#F5EBD8]">
                        {activeStage.security}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#091326] border border-[#263754] p-4">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-2">
                      Execution Signature
                    </div>
                    <pre className="text-xs font-mono text-[#24B47E] whitespace-pre-wrap break-all leading-relaxed">
                      {activeStage.command}
                    </pre>
                  </div>

                  {/* Quick Step Dots */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#263754]">
                    <span className="text-xs text-[#A6A9B0]">Select any node to inspect</span>
                    <div className="flex items-center gap-1.5">
                      {stages.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setAutoPlay(false)
                            setSelectedIdx(idx)
                          }}
                          aria-label={`Inspect stage ${s.step}: ${s.label}`}
                          className={`h-2 rounded-full transition-all ${
                            idx === selectedIdx
                              ? 'w-5 bg-[#E31837]'
                              : 'w-2 bg-[#263754] hover:bg-[#A6A9B0]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
