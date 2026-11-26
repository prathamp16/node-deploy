import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Activity, Container, Workflow, Server, Clock, HeartPulse, RefreshCw, Info } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionHeader from './ui/SectionHeader'

function StatusDot({ state, prefersReducedMotion }) {
  const colorClass =
    state === 'live' ? 'bg-[#24B47E]' : state === 'offline' ? 'bg-[#E31837]' : 'bg-[#F5EBD8]'
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0">
      {!prefersReducedMotion && state === 'live' && (
        <span
          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${colorClass}`}
        />
      )}
      <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${colorClass}`} />
    </span>
  )
}

function formatUptime(seconds) {
  if (typeof seconds !== 'number') return '—'
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`
  if (mins > 0) return `${mins}m ${secs}s`
  return `${secs}s`
}

const demoCards = [
  {
    icon: Container,
    title: 'Docker Image Status',
    status: 'Demo Template Ready',
    detail: 'ghcr.io/<repo>:latest · Multi-stage node:20-alpine',
    note: 'Live registry digests require GitHub Packages API integration.',
  },
  {
    icon: Workflow,
    title: 'CI/CD Pipeline Status',
    status: 'Demo Workflow Configured',
    detail: '.github/workflows/deploy.yml · Trigger: push to main',
    note: 'Live workflow run status requires GitHub Actions API token.',
  },
  {
    icon: Server,
    title: 'Server Status',
    status: 'Demo Infrastructure Target',
    detail: 'GCP Compute Engine · Ubuntu LTS · Port 3000',
    note: 'Live VM telemetry requires GCP Cloud Monitoring integration.',
  },
  {
    icon: Clock,
    title: 'Last Deployment',
    status: 'Not Connected to CI/CD',
    detail: 'Connect GitHub Actions webhook for live release history',
    note: 'Displayed as demo placeholder until deployed to GitHub + GCP.',
  },
]

export default function Deployment() {
  const prefersReducedMotion = useReducedMotion()
  const [health, setHealth] = useState(null)
  const [appStatus, setAppStatus] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const loadTelemetry = useCallback(async () => {
    try {
      const [healthRes, statusRes] = await Promise.all([
        fetch('/health'),
        fetch('/api/status'),
      ])
      if (healthRes.ok && statusRes.ok) {
        const [healthJson, statusJson] = await Promise.all([
          healthRes.json(),
          statusRes.json(),
        ])
        setHealth(healthJson)
        setAppStatus(statusJson)
        setError(false)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleManualRefresh = () => {
    setLoading(true)
    loadTelemetry()
  }

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      loadTelemetry()
    }, 0)
    const interval = setInterval(loadTelemetry, 30000)
    return () => {
      clearTimeout(initialTimer)
      clearInterval(interval)
    }
  }, [loadTelemetry])

  return (
    <section id="deployment" className="py-20 md:py-28 relative bg-[#101C36] border-y border-[#263754]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Deployment"
          title="Deployment & Health Telemetry"
          subtitle="Live Express service probes paired with transparently labelled CI/CD and cloud preview states."
        />

        {/* Transparency Banner */}
        <div className="mb-8 p-4 rounded-xl border border-[#263754] bg-[#091326] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <Info size={18} className="text-[#E31837] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm text-[#A6A9B0]">
              <strong className="text-[#FFF9EF] font-semibold">Telemetry Transparency:</strong>{' '}
              Application Status &amp; API Health query the real backend (<code className="text-[#F5EBD8]">/api/status</code> &amp; <code className="text-[#F5EBD8]">/health</code>). External GitHub Actions, GHCR, and GCP VM cards show a{' '}
              <span className="text-[#F5EBD8] font-mono uppercase text-xs">Demo</span> state until external APIs are connected.
            </p>
          </div>
          <button
            type="button"
            onClick={handleManualRefresh}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#263754] bg-[#101C36] text-xs font-mono text-[#F5EBD8] hover:border-[#E31837] transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin text-[#E31837]' : 'text-[#E31837]'} />
            Refresh Probes
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Card 1: Application Status (LIVE when backend responds) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 110, damping: 22 }}
            className="p-6 md:p-7 rounded-2xl bg-[#091326] border border-[#263754] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#101C36] border border-[#263754] flex items-center justify-center">
                  <Activity className={appStatus && !error ? 'text-[#24B47E]' : 'text-[#E31837]'} size={20} />
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded font-mono text-[10px] font-bold uppercase tracking-wider ${
                    appStatus && !error
                      ? 'bg-[#24B47E]/15 text-[#24B47E] border border-[#24B47E]/30'
                      : 'bg-[#E31837]/15 text-[#E31837] border border-[#E31837]/30'
                  }`}
                >
                  {appStatus && !error ? 'Live' : 'Offline'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#FFF9EF] mb-2">Application Status</h3>
              {appStatus && !error ? (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <StatusDot state="live" prefersReducedMotion={prefersReducedMotion} />
                    <span className="text-sm font-semibold text-[#24B47E]">
                      Running · {appStatus.app} v{appStatus.version}
                    </span>
                  </div>
                  <dl className="grid grid-cols-2 gap-2 text-xs font-mono pt-3 border-t border-[#263754]">
                    <div>
                      <dt className="text-[#A6A9B0]">ENV</dt>
                      <dd className="text-[#F5EBD8]">{appStatus.environment}</dd>
                    </div>
                    <div>
                      <dt className="text-[#A6A9B0]">PORT</dt>
                      <dd className="text-[#F5EBD8]">{appStatus.port}</dd>
                    </div>
                  </dl>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <StatusDot state="offline" prefersReducedMotion={prefersReducedMotion} />
                    <span className="text-sm font-semibold text-[#E31837]">
                      {loading ? 'Probing /api/status...' : 'Backend Unreachable'}
                    </span>
                  </div>
                  <p className="text-xs text-[#A6A9B0] leading-relaxed">
                    Start the Express server on port 3000 to inspect live environment and runtime metadata.
                  </p>
                </>
              )}
            </div>
          </motion.div>

          {/* Cards 2–5: Clearly labelled DEMO cards */}
          {demoCards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: (i + 1) * 0.06,
                  type: 'spring',
                  stiffness: 110,
                  damping: 22,
                }}
                className="p-6 md:p-7 rounded-2xl bg-[#091326] border border-[#263754] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#101C36] border border-[#263754] flex items-center justify-center">
                      <Icon className="text-[#F5EBD8]" size={20} />
                    </div>
                    <span className="px-2.5 py-0.5 rounded font-mono text-[10px] font-bold uppercase tracking-wider bg-[#263754] text-[#F5EBD8]">
                      Demo State
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#FFF9EF] mb-2">{card.title}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <StatusDot state="demo" prefersReducedMotion={prefersReducedMotion} />
                    <span className="text-sm font-medium text-[#F5EBD8]">{card.status}</span>
                  </div>
                  <p className="text-xs font-mono text-[#A6A9B0] mb-3">{card.detail}</p>
                </div>

                <p className="text-[11px] text-[#A6A9B0]/85 pt-3 border-t border-[#263754]">
                  {card.note}
                </p>
              </motion.div>
            )
          })}

          {/* Card 6: API Health (LIVE polling /health) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 110, damping: 22 }}
            className="p-6 md:p-7 rounded-2xl bg-[#091326] border border-[#263754] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#101C36] border border-[#263754] flex items-center justify-center">
                  <HeartPulse className={health && !error ? 'text-[#24B47E]' : 'text-[#E31837]'} size={20} />
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded font-mono text-[10px] font-bold uppercase tracking-wider ${
                    health && !error
                      ? 'bg-[#24B47E]/15 text-[#24B47E] border border-[#24B47E]/30'
                      : 'bg-[#E31837]/15 text-[#E31837] border border-[#E31837]/30'
                  }`}
                >
                  {health && !error ? 'Live' : 'Offline'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#FFF9EF] mb-2">API Health</h3>
              {health && !error ? (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <StatusDot state="live" prefersReducedMotion={prefersReducedMotion} />
                    <span className="text-sm font-semibold text-[#24B47E] capitalize">
                      {health.status}
                    </span>
                  </div>
                  <dl className="grid grid-cols-2 gap-2 text-xs font-mono pt-3 border-t border-[#263754]">
                    <div>
                      <dt className="text-[#A6A9B0]">UPTIME</dt>
                      <dd className="text-[#F5EBD8]">{formatUptime(health.uptime)}</dd>
                    </div>
                    <div>
                      <dt className="text-[#A6A9B0]">CHECKED</dt>
                      <dd className="text-[#F5EBD8]">
                        {new Date(health.timestamp).toLocaleTimeString()}
                      </dd>
                    </div>
                  </dl>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <StatusDot state="offline" prefersReducedMotion={prefersReducedMotion} />
                    <span className="text-sm font-semibold text-[#E31837]">
                      {loading ? 'Checking /health...' : 'Endpoint Unreachable'}
                    </span>
                  </div>
                  <p className="text-xs text-[#A6A9B0] leading-relaxed">
                    Waiting for live response from <code className="text-[#F5EBD8]">GET /health</code>.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
