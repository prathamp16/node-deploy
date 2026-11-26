import { useState, useEffect, Fragment } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ExternalLink, RotateCcw, CheckCircle2, ShieldCheck, Terminal } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SITE_CONFIG } from '../config/site'
import MagneticButton from './ui/MagneticButton'
import { DockerLogo, GcpLogo, GitHubActionsLogo } from './ui/BrandLogos'

const deployLines = [
  '$ git push origin main',
  '→ Triggering GitHub Actions CI/CD workflow...',
  '→ Building multi-stage Docker image (node:20-alpine)...',
  '→ Excluding .env via .dockerignore (verified)',
  '→ Pushing image digest to ghcr.io/node-deploy:latest',
  '→ SSH handshake → GCP Compute Engine VM',
  '✓ Container healthy on port 3000 (GET / & GET /secret ready)',
]

const pipelineStages = [
  { id: '01', name: 'Commit' },
  { id: '02', name: 'Actions' },
  { id: '03', name: 'Docker' },
  { id: '04', name: 'GHCR' },
  { id: '05', name: 'GCP VM' },
]

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  // Real backend health check for the hero telemetry status pill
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

  // Animated terminal state (explicitly marked as simulated pipeline visualization)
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
      }, 4500)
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
        currentLine === 0 ? 42 : 18
      )
      return () => clearTimeout(charTimer)
    } else {
      const nextTimer = setTimeout(() => {
        setCurrentLine((l) => l + 1)
        setCurrentChar(0)
      }, 320)
      return () => clearTimeout(nextTimer)
    }
  }, [currentLine, currentChar, prefersReducedMotion])

  const displayedLines = prefersReducedMotion ? deployLines : termLines

  // Subtle background movement tracking pointer
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 50, damping: 24 })
  const smoothY = useSpring(pointerY, { stiffness: 50, damping: 24 })
  const gridX = useTransform(smoothX, [-0.5, 0.5], [-12, 12])
  const gridY = useTransform(smoothY, [-0.5, 0.5], [-12, 12])

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return
    const { innerWidth, innerHeight } = window
    pointerX.set(e.clientX / innerWidth - 0.5)
    pointerY.set(e.clientY / innerHeight - 0.5)
  }

  const headlineWords = ['FROM', 'CODE', 'TO', 'CLOUD.']
  const subWords = ['Build.', 'Containerize.', 'Automate.', 'Deploy.']

  const activeStageIndex = Math.min(
    pipelineStages.length - 1,
    Math.floor((currentLine / deployLines.length) * pipelineStages.length)
  )

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 md:pt-28 md:pb-24 bg-[#091326]"
    >
      {/* Subtle architectural coordinate grid with pointer parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: gridX, y: gridY }}
        className="pointer-events-none absolute -inset-6 opacity-[0.06]"
        aria-hidden="true"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(#F5EBD8 1px, transparent 1px), linear-gradient(90deg, #F5EBD8 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </motion.div>

      {/* Precision automotive racing line along the top edge */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E31837]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-6">
            {/* Live / Demo Status Indicator */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#263754] bg-[#101C36] text-xs font-mono uppercase tracking-[0.16em] text-[#F5EBD8] mb-8"
            >
              <span className="relative flex h-2.5 w-2.5">
                {!prefersReducedMotion && (
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      backendLive ? 'bg-[#24B47E]' : 'bg-[#E31837]'
                    }`}
                  />
                )}
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    backendLive ? 'bg-[#24B47E]' : 'bg-[#E31837]'
                  }`}
                />
              </span>
              <span>
                {backendLive === true
                  ? 'API Service Online · Port 3000'
                  : backendLive === false
                    ? 'Frontend Preview · Backend Offline'
                    : 'Checking Service Telemetry...'}
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-[#FFF9EF] leading-[1.02] mb-6">
              {headlineWords.map((word, i) => {
                const isHighlight = word === 'CLOUD.'
                return (
                  <Fragment key={word}>
                    <motion.span
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + i * 0.09,
                      type: 'spring',
                      stiffness: 110,
                      damping: 20,
                    }}
                    className={`inline-block mr-3 sm:mr-4 ${isHighlight ? 'text-[#E31837]' : ''}`}
                  >
                    {word}
                  </motion.span>
                  {i < headlineWords.length - 1 ? ' ' : ''}
                </Fragment>
              )
              })}
            </h1>

            {/* Supporting Staggered Cadence */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-6">
              {subWords.map((word, i) => (
                <motion.span
                  key={word}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.42 + i * 0.1,
                    type: 'spring',
                    stiffness: 110,
                    damping: 20,
                  }}
                  className="text-lg sm:text-xl font-semibold text-[#F5EBD8]"
                >
                  {word}
                  {i < subWords.length - 1 && (
                    <span className="ml-2.5 text-[#E31837]" aria-hidden="true">
                      /
                    </span>
                  )}
                </motion.span>
              ))}
            </div>

            {/* Exact Description */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
              className="text-[#A6A9B0] text-base sm:text-lg max-w-xl mb-9 leading-relaxed"
            >
              A production-minded Node.js application powered by Docker, GitHub Actions and Google Cloud Platform.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.92, type: 'spring', stiffness: 100, damping: 20 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <MagneticButton
                type="button"
                onClick={() =>
                  document
                    .getElementById('overview')
                    ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
                }
                className="group inline-flex items-center gap-2.5 bg-[#E31837] text-[#FFF9EF] hover:bg-[#c81530] rounded-lg px-6 py-3.5 font-semibold text-sm sm:text-base transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
              >
                Explore Project
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </MagneticButton>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#F5EBD8]/35 bg-[#101C36] text-[#F5EBD8] hover:border-[#F5EBD8] hover:bg-[#263754]/50 rounded-lg px-6 py-3.5 font-semibold text-sm sm:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
              >
                View GitHub Repository
                <ExternalLink size={16} />
              </a>
            </motion.div>

            {/* Endpoint Specs Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.05, duration: 0.5 }}
              className="grid grid-cols-2 gap-3 max-w-md pt-6 border-t border-[#263754]"
            >
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded bg-[#24B47E]/15 text-[#24B47E] font-mono text-xs font-semibold">
                  GET /
                </span>
                <span className="text-xs text-[#A6A9B0]">Public Greeting API</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded bg-[#E31837]/15 text-[#E31837] font-mono text-xs font-semibold">
                  GET /secret
                </span>
                <span className="text-xs text-[#A6A9B0]">HTTP Basic Auth</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Telemetry Cockpit (Terminal + Docker/GCP Visuals + Pipeline Preview) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, type: 'spring', stiffness: 90, damping: 20 }}
            className="lg:col-span-6 space-y-4"
          >
            {/* Animated Terminal Visualization */}
            <div className="rounded-2xl border border-[#263754] bg-[#101C36] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#263754] bg-[#091326]/60">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E31837]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F5EBD8]/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#24B47E]" />
                  <span className="ml-2 inline-flex items-center gap-1.5 text-xs text-[#A6A9B0] font-mono">
                    <Terminal size={12} className="text-[#E31837]" />
                    ci-cd-pipeline.log
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#263754] text-[10px] font-mono uppercase tracking-wider text-[#A6A9B0]">
                    Preview
                  </span>
                  <button
                    type="button"
                    onClick={replayTerminal}
                    className="p-1 rounded text-[#A6A9B0] hover:text-[#F5EBD8] hover:bg-[#263754] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                    aria-label="Replay pipeline log preview"
                    title="Replay animation"
                  >
                    <RotateCcw size={13} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] h-52 overflow-hidden bg-[#091326]/40">
                {displayedLines.map((line, i) => {
                  const isSuccess = line?.startsWith('✓')
                  const isCommand = line?.startsWith('$')
                  return (
                    <div
                      key={i}
                      className={`leading-relaxed ${
                        isSuccess
                          ? 'text-[#24B47E] font-medium'
                          : isCommand
                            ? 'text-[#FFF9EF] font-semibold'
                            : 'text-[#A6A9B0]'
                      }`}
                    >
                      {line}
                      {i === currentLine && !prefersReducedMotion && (
                        <span className="inline-block w-2 h-3.5 ml-1 align-middle bg-[#E31837] animate-pulse" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Docker & Google Cloud Visual Elements */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Docker Visual Card */}
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                className="p-4 rounded-xl border border-[#263754] bg-[#101C36] hover:border-[#E31837]/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#091326] border border-[#263754] flex items-center justify-center text-[#F5EBD8]">
                      <DockerLogo className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-[#A6A9B0]">Container</div>
                      <div className="text-sm font-semibold text-[#FFF9EF]">Docker Multi-Stage</div>
                    </div>
                  </div>
                  <ShieldCheck size={16} className="text-[#24B47E]" />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#A6A9B0] pt-2.5 border-t border-[#263754]">
                  <span>node:20-alpine</span>
                  <span className="text-[#F5EBD8]">non-root user</span>
                </div>
              </motion.div>

              {/* GCP Visual Card */}
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                className="p-4 rounded-xl border border-[#263754] bg-[#101C36] hover:border-[#E31837]/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#091326] border border-[#263754] flex items-center justify-center text-[#E31837]">
                      <GcpLogo className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-[#A6A9B0]">Cloud Target</div>
                      <div className="text-sm font-semibold text-[#FFF9EF]">GCP Compute Engine</div>
                    </div>
                  </div>
                  <CheckCircle2 size={16} className="text-[#24B47E]" />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#A6A9B0] pt-2.5 border-t border-[#263754]">
                  <span>Ubuntu + Docker</span>
                  <span className="text-[#F5EBD8]">SSH Key Auth</span>
                </div>
              </motion.div>
            </div>

            {/* Animated CI/CD Pipeline Mini-Preview */}
            <div className="rounded-xl border border-[#263754] bg-[#101C36] p-4">
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2">
                  <GitHubActionsLogo className="w-4 h-4 text-[#E31837]" />
                  <span className="text-xs font-mono uppercase tracking-wider text-[#F5EBD8]">
                    Automated CI/CD Track
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#A6A9B0]">push → main</span>
              </div>

              <div className="flex items-center justify-between gap-1">
                {pipelineStages.map((stage, i) => {
                  const isActive = i <= activeStageIndex
                  const isCurrent = i === activeStageIndex && currentLine < deployLines.length
                  return (
                    <div key={stage.id} className="flex items-center flex-1 last:flex-none">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-lg border font-mono text-[11px] font-bold flex items-center justify-center transition-colors duration-300 ${
                            isCurrent
                              ? 'bg-[#E31837] border-[#E31837] text-[#FFF9EF]'
                              : isActive
                                ? 'bg-[#24B47E]/15 border-[#24B47E]/50 text-[#24B47E]'
                                : 'bg-[#091326] border-[#263754] text-[#A6A9B0]'
                          }`}
                        >
                          {stage.id}
                        </div>
                        <span className="mt-1.5 text-[10px] font-mono text-[#A6A9B0]">
                          {stage.name}
                        </span>
                      </div>

                      {i < pipelineStages.length - 1 && (
                        <div className="flex-1 h-[2px] bg-[#263754] mx-1.5 -mt-4 relative overflow-hidden rounded-full">
                          <motion.div
                            animate={{ width: i < activeStageIndex ? '100%' : '0%' }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                            className="absolute inset-y-0 left-0 bg-[#E31837]"
                          />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
