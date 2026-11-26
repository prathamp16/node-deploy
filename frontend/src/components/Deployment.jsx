import { useState, useEffect, useCallback } from 'react'
import { Activity, Container, Workflow, Server, Clock, HeartPulse, RefreshCw } from 'lucide-react'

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
    status: 'Demo Template',
    detail: 'ghcr.io/prathamp16/node-deploy:latest',
    note: 'Requires GitHub Packages API for live image digests.',
  },
  {
    icon: Workflow,
    title: 'CI/CD Pipeline Status',
    status: 'Demo Workflow',
    detail: '.github/workflows/deploy.yml · push to main',
    note: 'Requires GitHub Actions API for live run status.',
  },
  {
    icon: Server,
    title: 'Server Status',
    status: 'Demo Target',
    detail: 'GCP Compute Engine · Ubuntu LTS',
    note: 'Requires GCP Cloud Monitoring for live VM metrics.',
  },
  {
    icon: Clock,
    title: 'Last Deployment',
    status: 'Not Connected',
    detail: 'Awaiting live CI/CD webhook integration',
    note: 'Honest placeholder until connected to live deployment feed.',
  },
]

export default function Deployment() {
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
    <section id="deployment" className="py-20 md:py-28 bg-[#091326] border-t border-[#263754]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#E31837] font-semibold mb-3">
              04 — Deployment Dashboard
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#FFF9EF] mb-3">
              Runtime Probes &amp; Infrastructure State
            </h2>
            <p className="text-sm sm:text-base text-[#A6A9B0] leading-relaxed">
              Application Status and API Health query live Express endpoints; external cloud and CI/CD cells are explicitly marked as Demo states.
            </p>
          </div>

          <button
            type="button"
            onClick={handleManualRefresh}
            disabled={loading}
            className="inline-flex self-start items-center gap-2 px-3.5 py-2 rounded-md border border-[#263754] bg-[#101C36] text-xs font-mono text-[#F5EBD8] hover:border-[#E31837] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin text-[#E31837]' : 'text-[#E31837]'} />
            Refresh Probes
          </button>
        </div>

        {/* Hairline 1px Telemetry Matrix */}
        <div className="rounded-lg border border-[#263754] bg-[#263754] grid sm:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden">
          {/* Cell 1: Live Application Status */}
          <div className="p-6 bg-[#101C36] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#FFF9EF]">
                  <Activity size={16} className={appStatus && !error ? 'text-[#24B47E]' : 'text-[#E31837]'} />
                  Application Status
                </div>
                <span
                  className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase tracking-wider ${
                    appStatus && !error
                      ? 'bg-[#24B47E]/15 text-[#24B47E]'
                      : 'bg-[#E31837]/15 text-[#E31837]'
                  }`}
                >
                  {appStatus && !error ? 'Live' : 'Offline'}
                </span>
              </div>

              {appStatus && !error ? (
                <div className="text-sm font-semibold text-[#24B47E] mb-4">
                  Running · {appStatus.app} v{appStatus.version}
                </div>
              ) : (
                <div className="text-sm font-medium text-[#E31837] mb-4">
                  {loading ? 'Probing /api/status...' : 'Backend Unreachable'}
                </div>
              )}
            </div>

            {appStatus && !error ? (
              <div className="flex items-center justify-between text-xs font-mono text-[#A6A9B0] pt-3 border-t border-[#263754]">
                <span>ENV: {appStatus.environment}</span>
                <span>PORT: {appStatus.port}</span>
              </div>
            ) : (
              <div className="text-xs text-[#A6A9B0] pt-3 border-t border-[#263754]">
                Start Express on port 3000 for live metadata.
              </div>
            )}
          </div>

          {/* Cells 2–5: Clearly labelled Demo States */}
          {demoCards.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.title} className="p-6 bg-[#101C36] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-[#FFF9EF]">
                      <Icon size={16} className="text-[#F5EBD8]" />
                      {card.title}
                    </div>
                    <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase tracking-wider bg-[#263754] text-[#F5EBD8]">
                      Demo
                    </span>
                  </div>

                  <div className="text-sm font-medium text-[#F5EBD8] mb-1">{card.status}</div>
                  <div className="text-xs font-mono text-[#A6A9B0] mb-4 truncate">
                    {card.detail}
                  </div>
                </div>

                <div className="text-[11px] text-[#A6A9B0]/85 pt-3 border-t border-[#263754]">
                  {card.note}
                </div>
              </div>
            )
          })}

          {/* Cell 6: Live API Health */}
          <div className="p-6 bg-[#101C36] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#FFF9EF]">
                  <HeartPulse size={16} className={health && !error ? 'text-[#24B47E]' : 'text-[#E31837]'} />
                  API Health
                </div>
                <span
                  className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase tracking-wider ${
                    health && !error
                      ? 'bg-[#24B47E]/15 text-[#24B47E]'
                      : 'bg-[#E31837]/15 text-[#E31837]'
                  }`}
                >
                  {health && !error ? 'Live' : 'Offline'}
                </span>
              </div>

              {health && !error ? (
                <div className="text-sm font-semibold text-[#24B47E] capitalize mb-4">
                  {health.status}
                </div>
              ) : (
                <div className="text-sm font-medium text-[#E31837] mb-4">
                  {loading ? 'Checking /health...' : 'Endpoint Unreachable'}
                </div>
              )}
            </div>

            {health && !error ? (
              <div className="flex items-center justify-between text-xs font-mono text-[#A6A9B0] pt-3 border-t border-[#263754] tabular-nums">
                <span>UPTIME: {formatUptime(health.uptime)}</span>
                <span>{new Date(health.timestamp).toLocaleTimeString()}</span>
              </div>
            ) : (
              <div className="text-xs text-[#A6A9B0] pt-3 border-t border-[#263754]">
                Waiting for response from GET /health.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
