import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Play, Pause, FileCode2, ShieldCheck } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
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
    artifact: 'Application source + Dockerfile + .dockerignore',
    security: '.env stays strictly local and excluded from Git',
    file: '.gitignore',
    command: 'git add . && git commit -m "release: update service" && git push origin main',
    description:
      'Changes to the Express API or React interface are tested locally with dotenv before pushing to main.',
  },
  {
    step: '02',
    id: 'github-repo',
    label: 'GitHub Repository',
    sub: 'Source Control & Secrets',
    icon: GitHubLogo,
    artifact: 'main branch commit SHA',
    security: 'Encrypted GitHub Actions Secrets vault',
    file: 'Settings → Secrets',
    command: 'push -> refs/heads/main (triggers deploy.yml)',
    description:
      'Stores repository source and encrypted deployment secrets (GCP_HOST, GCP_USERNAME, GCP_SSH_KEY, APP_USERNAME, APP_PASSWORD, SECRET_MESSAGE).',
  },
  {
    step: '03',
    id: 'github-actions',
    label: 'GitHub Actions',
    sub: 'CI/CD Orchestrator',
    icon: GitHubActionsLogo,
    artifact: 'Build & Deploy workflow run',
    security: 'Least-privilege GITHUB_TOKEN & masked logs',
    file: '.github/workflows/deploy.yml',
    command: 'jobs: build -> needs: [build] -> deploy',
    description:
      'Automated runner checks out code, authenticates with GHCR, enables Docker Buildx caching, and orchestrates the rollout.',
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
    security: 'Scoped package write/read permissions',
    file: 'ghcr.io',
    command: 'docker push ghcr.io/<owner>/node-deploy:latest',
    description:
      'Publishes versioned OCI container images tagged by commit SHA and latest for deterministic pulls and rollbacks.',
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
      'Connects over SSH to the GCP VM, pulls the latest image, replaces the running container, and injects secrets via environment variables.',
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
      'Serves the compiled React UI to browsers and exposes GET /, GET /secret, and GET /health from one hardened container.',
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
    }, 3400)
    return () => clearInterval(timer)
  }, [autoPlay, prefersReducedMotion])

  const activeStage = stages[selectedIdx]
  const ActiveIcon = activeStage.icon

  return (
    <section id="architecture" className="py-20 md:py-28 bg-[#091326] border-t border-[#263754]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#E31837] font-semibold mb-3">
              02 — Infrastructure Topology
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#FFF9EF] mb-3">
              Developer to Production Execution Flow
            </h2>
            <p className="text-sm sm:text-base text-[#A6A9B0] leading-relaxed">
              Select any stage in the pipeline to inspect its build artifact, configuration file, and security boundary.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex self-start items-center gap-2 px-3.5 py-2 rounded-md border border-[#263754] bg-[#101C36] text-xs font-mono text-[#F5EBD8] hover:border-[#E31837] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
          >
            {autoPlay ? <Pause size={13} className="text-[#E31837]" /> : <Play size={13} className="text-[#24B47E]" />}
            {autoPlay ? 'Pause Trace' : 'Auto Trace'}
          </button>
        </div>

        {/* Unified Schematic Frame */}
        <div className="rounded-lg border border-[#263754] bg-[#101C36] overflow-hidden grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#263754]">
          {/* Left Pipeline Rail */}
          <div className="lg:col-span-6 p-4 sm:p-6">
            <div className="relative">
              {/* Vertical SVG Bus Line */}
              <svg
                className="pointer-events-none absolute left-[27px] top-6 bottom-6 w-2 h-[calc(100%-3rem)]"
                aria-hidden="true"
              >
                <line x1="4" y1="0" x2="4" y2="100%" stroke="#263754" strokeWidth="1.5" />
                {!prefersReducedMotion && (
                  <motion.line
                    x1="4"
                    y1="0"
                    x2="4"
                    y2="100%"
                    stroke="#E31837"
                    strokeWidth="1.5"
                    strokeDasharray="6 10"
                    animate={{ strokeDashoffset: [0, -32] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </svg>

              <div className="space-y-2">
                {stages.map((stage, i) => {
                  const Icon = stage.icon
                  const isSelected = i === selectedIdx
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setAutoPlay(false)
                        setSelectedIdx(i)
                      }}
                      className={`relative w-full flex items-center justify-between gap-3 px-3 py-3 rounded-md border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                        isSelected
                          ? 'bg-[#091326] border-[#E31837]'
                          : 'bg-transparent border-transparent hover:bg-[#091326]/50 hover:border-[#263754]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`relative z-10 w-8 h-8 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? stage.isFinal
                                ? 'bg-[#24B47E] text-[#091326]'
                                : 'bg-[#E31837] text-[#FFF9EF]'
                              : 'bg-[#091326] border border-[#263754] text-[#A6A9B0]'
                          }`}
                        >
                          {stage.step}
                        </span>

                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isSelected
                              ? stage.isFinal
                                ? 'text-[#24B47E]'
                                : 'text-[#E31837]'
                              : 'text-[#F5EBD8]'
                          }`}
                        />

                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#FFF9EF] truncate">
                            {stage.label}
                          </div>
                          <div className="text-xs text-[#A6A9B0] truncate">{stage.sub}</div>
                        </div>
                      </div>

                      <span className="hidden sm:inline-block text-[11px] font-mono text-[#A6A9B0] shrink-0">
                        {stage.file}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Stage Specification Panel */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#091326]/50 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-[#263754] pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-md bg-[#101C36] border border-[#263754] flex items-center justify-center text-[#E31837]">
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#FFF9EF]">{activeStage.label}</h3>
                      <p className="text-xs font-mono text-[#A6A9B0]">{activeStage.sub}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#E31837] font-semibold">
                    {activeStage.step} / 07
                  </span>
                </div>

                <p className="text-sm text-[#F5EBD8]/90 leading-relaxed">
                  {activeStage.description}
                </p>

                <dl className="grid sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-md bg-[#101C36] border border-[#263754]">
                    <dt className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                      <FileCode2 size={12} className="text-[#E31837]" />
                      Artifact
                    </dt>
                    <dd className="text-xs sm:text-sm font-medium text-[#FFF9EF]">
                      {activeStage.artifact}
                    </dd>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#101C36] border border-[#263754]">
                    <dt className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                      <ShieldCheck size={12} className="text-[#24B47E]" />
                      Security Boundary
                    </dt>
                    <dd className="text-xs sm:text-sm font-medium text-[#F5EBD8]">
                      {activeStage.security}
                    </dd>
                  </div>
                </dl>

                <div className="rounded-md bg-[#091326] border border-[#263754] p-4">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-2">
                    Execution Signature
                  </div>
                  <pre className="text-xs font-mono text-[#24B47E] whitespace-pre-wrap break-all leading-relaxed">
                    {activeStage.command}
                  </pre>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#263754]">
              <span className="text-xs font-mono text-[#A6A9B0]">Stage Selector</span>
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
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === selectedIdx ? 'w-6 bg-[#E31837]' : 'w-2 bg-[#263754] hover:bg-[#A6A9B0]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
