import { useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, RotateCcw, Terminal } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SITE_CONFIG } from '../config/site'
import MagneticButton from './ui/MagneticButton'
import { DockerLogo, GcpLogo, GitHubActionsLogo } from './ui/BrandLogos'

const deployLines = [
  '$ git push origin main',
  '  [actions] workflow deploy.yml triggered',
  '  [docker]  building node:20-alpine multi-stage image',
  '  [ignore]  .env excluded from build context',
  '  [ghcr]    pushed ghcr.io/prathamp16/node-deploy:latest',
  '  [gcp-vm]  ssh rollout -> container healthy on :3000',
]

const pipelineStages = ['Commit', 'Actions', 'Docker', 'GHCR', 'GCP VM']

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const [backendLive, setBackendLive] = useState(null)

  useEffect(() => {
    let active = true
    fetch('/health')
      .then((res) => {
        if (active) setBackendLive(res.ok)
      })
      .catch(() => {
        if (active) setBackendLive(false)
      })
    return () => {
      active = false
    }
  }, [])

  const [termLines, setTermLines] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)

  const replayTerminal = () => {
    if (prefersReducedMotion) return
    setTermLines([])
    setCurrentLine(0)
    setCurrentChar(0)
  }

  useEffect(() => {
    if (prefersReducedMotion) return

    if (currentLine >= deployLines.length) {
      const resetTimer = setTimeout(() => {
        setTermLines([])
        setCurrentLine(0)
        setCurrentChar(0)
      }, 5000)
      return () => clearTimeout(resetTimer)
    }

    const line = deployLines[currentLine]
    if (currentChar <= line.length) {
      const charTimer = setTimeout(
        () => {
          setTermLines((prev) => {
            const copy = [...prev]
            copy[currentLine] = line.slice(0, currentChar)
            return copy
          })
          setCurrentChar((c) => c + 1)
        },
        currentLine === 0 ? 36 : 14
      )
      return () => clearTimeout(charTimer)
    } else {
      const nextTimer = setTimeout(() => {
        setCurrentLine((l) => l + 1)
        setCurrentChar(0)
      }, 260)
      return () => clearTimeout(nextTimer)
    }
  }, [currentLine, currentChar, prefersReducedMotion])

  const displayedLines = prefersReducedMotion ? deployLines : termLines

  // Subtle background grid parallax
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 45, damping: 26 })
  const smoothY = useSpring(pointerY, { stiffness: 45, damping: 26 })
  const gridX = useTransform(smoothX, [-0.5, 0.5], [-8, 8])
  const gridY = useTransform(smoothY, [-0.5, 0.5], [-8, 8])

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return
    pointerX.set(e.clientX / window.innerWidth - 0.5)
    pointerY.set(e.clientY / window.innerHeight - 0.5)
  }

  const activeStageIndex = Math.min(
    pipelineStages.length - 1,
    Math.floor((currentLine / deployLines.length) * pipelineStages.length)
  )

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#091326] border-b border-[#263754]"
    >
      {/* Architectural coordinate grid */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: gridX, y: gridY }}
        className="pointer-events-none absolute -inset-4 opacity-[0.045]"
        aria-hidden="true"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(#F5EBD8 1px, transparent 1px), linear-gradient(90deg, #F5EBD8 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#A6A9B0] mb-6"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  backendLive ? 'bg-[#24B47E]' : 'bg-[#E31837]'
                }`}
              />
              <span>
                {backendLive === true
                  ? 'Express API Online · Port 3000'
                  : backendLive === false
                    ? 'Static Preview · Backend Offline'
                    : 'Probing Service...'}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl xl:text-[5.25rem] font-bold tracking-[-0.035em] text-[#FFF9EF] leading-[0.96] mb-6"
            >
              FROM CODE
              <br />
              TO <span className="text-[#E31837]">CLOUD.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl font-semibold text-[#F5EBD8] tracking-tight mb-4"
            >
              Build. Containerize. Automate. Deploy.
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#A6A9B0] text-base sm:text-lg max-w-xl leading-relaxed mb-9"
            >
              A production-minded Node.js application powered by Docker, GitHub Actions and Google Cloud Platform.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 mb-12"
            >
              <MagneticButton
                type="button"
                onClick={() =>
                  document
                    .getElementById('overview')
                    ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
                }
                className="group inline-flex items-center gap-2.5 bg-[#E31837] text-[#FFF9EF] hover:bg-[#c81530] rounded-md px-6 py-3 text-sm font-semibold tracking-wide transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
              >
                Explore Project
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </MagneticButton>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#263754] bg-[#101C36] text-[#F5EBD8] hover:border-[#F5EBD8]/60 rounded-md px-6 py-3 text-sm font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
              >
                View GitHub Repository
                <ArrowUpRight size={16} className="text-[#A6A9B0]" />
              </a>
            </motion.div>

            {/* Engineering Spec Strip */}
            <div className="grid grid-cols-3 gap-4 pt-7 border-t border-[#263754] max-w-xl">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                  Endpoints
                </div>
                <div className="text-sm font-mono font-semibold text-[#FFF9EF]">
                  GET / &amp; /secret
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                  Container
                </div>
                <div className="text-sm font-mono font-semibold text-[#FFF9EF]">
                  node:20-alpine
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                  Target Host
                </div>
                <div className="text-sm font-mono font-semibold text-[#FFF9EF]">
                  GCP Compute
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Unified Deployment Workbench */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-lg border border-[#263754] bg-[#101C36] overflow-hidden divide-y divide-[#263754]">
              {/* Console Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#091326]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#F5EBD8]">
                  <Terminal size={13} className="text-[#E31837]" />
                  <span>deploy.yml</span>
                  <span className="text-[#A6A9B0]">·</span>
                  <span className="text-[#A6A9B0]">main</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#A6A9B0]">
                    Simulated Log
                  </span>
                  <button
                    type="button"
                    onClick={replayTerminal}
                    className="p-1 rounded text-[#A6A9B0] hover:text-[#FFF9EF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                    aria-label="Replay pipeline log preview"
                  >
                    <RotateCcw size={13} />
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-4 sm:p-5 font-mono text-xs h-48 overflow-hidden bg-[#091326]/55">
                {displayedLines.map((line, i) => (
                  <div
                    key={i}
                    className={`leading-[1.7] ${
                      line?.startsWith('$')
                        ? 'text-[#FFF9EF] font-semibold'
                        : line?.includes('healthy')
                          ? 'text-[#24B47E]'
                          : 'text-[#A6A9B0]'
                    }`}
                  >
                    {line}
                    {i === currentLine && !prefersReducedMotion && (
                      <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-[#E31837] animate-pulse" />
                    )}
                  </div>
                ))}
              </div>

              {/* Pipeline Track */}
              <div className="px-4 py-3.5 bg-[#101C36]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0]">
                    <GitHubActionsLogo className="w-3.5 h-3.5 text-[#E31837]" />
                    CI/CD Stage
                  </span>
                  <span className="text-[11px] font-mono text-[#F5EBD8] tabular-nums">
                    {activeStageIndex + 1} / {pipelineStages.length}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {pipelineStages.map((stage, i) => {
                    const reached = i <= activeStageIndex
                    const active = i === activeStageIndex && currentLine < deployLines.length
                    return (
                      <div key={stage} className="space-y-1.5">
                        <div
                          className={`h-1 rounded-full transition-colors duration-300 ${
                            active
                              ? 'bg-[#E31837]'
                              : reached
                                ? 'bg-[#24B47E]'
                                : 'bg-[#263754]'
                          }`}
                        />
                        <div className="text-[10px] font-mono text-[#A6A9B0] truncate">
                          {stage}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Docker & GCP Infrastructure Bar */}
              <div className="grid grid-cols-2 divide-x divide-[#263754] bg-[#091326]/70">
                <div className="p-3.5 flex items-center gap-3">
                  <DockerLogo className="w-5 h-5 text-[#F5EBD8] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#FFF9EF] truncate">
                      Docker Image
                    </div>
                    <div className="text-[11px] font-mono text-[#A6A9B0] truncate">
                      Non-root · Multi-stage
                    </div>
                  </div>
                </div>
                <div className="p-3.5 flex items-center gap-3">
                  <GcpLogo className="w-5 h-5 text-[#E31837] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#FFF9EF] truncate">
                      Compute Engine
                    </div>
                    <div className="text-[11px] font-mono text-[#A6A9B0] truncate">
                      Ubuntu · SSH Deploy
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
