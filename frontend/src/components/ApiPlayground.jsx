import { useState } from 'react'
import { Send, Lock, Loader2, Clock, CheckCircle2, XCircle, Eye, EyeOff, RotateCcw } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import MagneticButton from './ui/MagneticButton'

function encodeBasicAuth(user, pass) {
  const bytes = new TextEncoder().encode(`${user}:${pass}`)
  let binary = ''
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

function formatPayload(rawText, contentType) {
  if (contentType && contentType.includes('application/json')) {
    try {
      return JSON.stringify(JSON.parse(rawText), null, 2)
    } catch {
      return rawText
    }
  }
  return rawText
}

export default function ApiPlayground() {
  useReducedMotion()

  const [helloLoading, setHelloLoading] = useState(false)
  const [helloResult, setHelloResult] = useState(null)

  const [secretLoading, setSecretLoading] = useState(false)
  const [secretResult, setSecretResult] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handlePublicRequest = async () => {
    setHelloLoading(true)
    const start = performance.now()
    try {
      const res = await fetch('/', {
        method: 'GET',
        headers: { Accept: 'application/json' },
      })
      const elapsed = Math.round(performance.now() - start)
      const contentType = res.headers.get('content-type') || ''
      const rawText = await res.text()

      if (contentType.includes('text/html')) {
        setHelloResult({
          status: 502,
          ok: false,
          time: elapsed,
          body: 'Received HTML instead of API response. Ensure the Node.js backend is running on port 3000.',
        })
        return
      }

      setHelloResult({
        status: res.status,
        ok: res.ok,
        time: elapsed,
        body: formatPayload(rawText, contentType),
      })
    } catch (err) {
      setHelloResult({
        status: 0,
        ok: false,
        time: null,
        body: `Request failed: ${err.message}. Verify the Node.js backend is running.`,
      })
    } finally {
      setHelloLoading(false)
    }
  }

  const handleSecretSubmit = async (e) => {
    e.preventDefault()
    setSecretLoading(true)
    const start = performance.now()
    try {
      const headers = {
        Accept: 'application/json',
        'X-Playground-Client': '1',
      }
      if (username || password) {
        headers.Authorization = `Basic ${encodeBasicAuth(username, password)}`
      }

      const res = await fetch('/secret', { method: 'GET', headers })
      const elapsed = Math.round(performance.now() - start)
      const contentType = res.headers.get('content-type') || ''
      const rawText = await res.text()

      let parsedMessage = null
      if (contentType.includes('application/json')) {
        try {
          const parsed = JSON.parse(rawText)
          if (res.ok && parsed.message) parsedMessage = parsed.message
        } catch {
          // ignore
        }
      }

      setSecretResult({
        status: res.status,
        ok: res.ok,
        time: elapsed,
        secretMessage: parsedMessage,
        body: formatPayload(rawText, contentType),
      })
    } catch (err) {
      setSecretResult({
        status: 0,
        ok: false,
        time: null,
        secretMessage: null,
        body: `Request failed: ${err.message}. Verify the Node.js backend is running.`,
      })
    } finally {
      setSecretLoading(false)
    }
  }

  const resetSecretForm = () => {
    setUsername('')
    setPassword('')
    setSecretResult(null)
  }

  const statusClasses = (status) =>
    status >= 200 && status < 300
      ? 'bg-[#24B47E]/15 text-[#24B47E] border-[#24B47E]/40'
      : 'bg-[#E31837]/15 text-[#E31837] border-[#E31837]/40'

  return (
    <section id="api-playground" className="py-20 md:py-28 bg-[#101C36] border-t border-[#263754]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#E31837] font-semibold mb-3">
            03 — API Playground
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#FFF9EF] mb-3">
            Live HTTP Request Workbench
          </h2>
          <p className="text-sm sm:text-base text-[#A6A9B0] leading-relaxed">
            Execute live requests against the Express backend. Nothing is mocked or hardcoded.
          </p>
        </div>

        {/* Unified 2-Column Split Workbench */}
        <div className="rounded-lg border border-[#263754] bg-[#091326] overflow-hidden grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#263754]">
          {/* Pane 1: GET / */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2 font-mono text-sm font-bold text-[#FFF9EF]">
                  <span className="px-2 py-0.5 rounded bg-[#24B47E]/15 text-[#24B47E] text-xs">
                    GET
                  </span>
                  <span>/</span>
                </div>
                <span className="text-xs font-mono text-[#A6A9B0]">Public · No Auth</span>
              </div>

              <h3 className="text-lg font-bold text-[#FFF9EF] mb-2">Public Greeting Route</h3>
              <p className="text-sm text-[#A6A9B0] mb-6 leading-relaxed">
                Queries <code className="text-[#F5EBD8]">GET /</code> with{' '}
                <code className="text-[#F5EBD8]">Accept: application/json</code> and measures round-trip latency.
              </p>

              <div className="mb-6">
                <MagneticButton
                  type="button"
                  onClick={handlePublicRequest}
                  disabled={helloLoading}
                  className="w-full flex items-center justify-center gap-2 bg-[#E31837] text-[#FFF9EF] hover:bg-[#c81530] rounded-md px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
                >
                  {helloLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {helloLoading ? 'Sending...' : 'Send Request'}
                </MagneticButton>
              </div>
            </div>

            <div
              aria-live="polite"
              className="rounded-md bg-[#101C36] border border-[#263754] p-4 min-h-[160px] flex flex-col justify-between"
            >
              {helloResult ? (
                <>
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#263754]">
                    <div className="flex items-center gap-2">
                      {helloResult.ok ? (
                        <CheckCircle2 size={15} className="text-[#24B47E]" />
                      ) : (
                        <XCircle size={15} className="text-[#E31837]" />
                      )}
                      <span
                        className={`px-2 py-0.5 rounded border font-mono text-xs font-bold ${statusClasses(
                          helloResult.status
                        )}`}
                      >
                        {helloResult.status === 0 ? 'NETWORK ERROR' : `HTTP ${helloResult.status}`}
                      </span>
                    </div>
                    {helloResult.time !== null && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A6A9B0] tabular-nums">
                        <Clock size={12} />
                        {helloResult.time} ms
                      </span>
                    )}
                  </div>
                  <pre className="text-xs sm:text-sm font-mono text-[#FFF9EF] whitespace-pre-wrap break-words leading-relaxed">
                    {helloResult.body}
                  </pre>
                </>
              ) : (
                <div className="m-auto text-xs font-mono text-[#A6A9B0]">
                  Awaiting request...
                </div>
              )}
            </div>
          </div>

          {/* Pane 2: GET /secret */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2 font-mono text-sm font-bold text-[#FFF9EF]">
                  <span className="px-2 py-0.5 rounded bg-[#E31837]/15 text-[#E31837] text-xs">
                    GET
                  </span>
                  <span>/secret</span>
                </div>
                <span className="text-xs font-mono text-[#A6A9B0]">Protected · Basic Auth</span>
              </div>

              <h3 className="text-lg font-bold text-[#FFF9EF] mb-2">Authenticated Secret Route</h3>
              <p className="text-sm text-[#A6A9B0] mb-5 leading-relaxed">
                Encodes your credentials into an <code className="text-[#F5EBD8]">Authorization: Basic</code> header verified on the server.
              </p>

              <form onSubmit={handleSecretSubmit} className="space-y-3.5 mb-6">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="basic-auth-username"
                      className="block text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1.5"
                    >
                      Username
                    </label>
                    <input
                      id="basic-auth-username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      placeholder="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-[#101C36] border border-[#263754] rounded-md px-3.5 py-2.5 text-[#FFF9EF] placeholder-[#A6A9B0]/45 text-sm focus:outline-none focus:ring-2 focus:ring-[#E31837] focus:border-[#E31837]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="basic-auth-password"
                      className="block text-[11px] font-mono uppercase tracking-wider text-[#A6A9B0] mb-1.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="basic-auth-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-[#101C36] border border-[#263754] rounded-md pl-3.5 pr-10 py-2.5 text-[#FFF9EF] placeholder-[#A6A9B0]/45 text-sm focus:outline-none focus:ring-2 focus:ring-[#E31837] focus:border-[#E31837]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A6A9B0] hover:text-[#F5EBD8] cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <MagneticButton
                    type="submit"
                    disabled={secretLoading}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#E31837] text-[#FFF9EF] hover:bg-[#c81530] rounded-md px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
                  >
                    {secretLoading ? <Loader2 size={16} className="animate-spin" /> : <Lock size={16} />}
                    {secretLoading ? 'Authenticating...' : 'Authenticate'}
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={resetSecretForm}
                    className="px-3.5 py-3 rounded-md border border-[#263754] bg-[#101C36] text-[#A6A9B0] hover:text-[#FFF9EF] hover:border-[#F5EBD8]/40 transition-colors cursor-pointer"
                    aria-label="Clear credentials and response"
                  >
                    <RotateCcw size={15} />
                  </button>
                </div>
              </form>
            </div>

            <div
              aria-live="polite"
              className="rounded-md bg-[#101C36] border border-[#263754] p-4 min-h-[160px] flex flex-col justify-between"
            >
              {secretResult ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-[#263754]">
                    <div className="flex items-center gap-2">
                      {secretResult.ok ? (
                        <CheckCircle2 size={15} className="text-[#24B47E]" />
                      ) : (
                        <XCircle size={15} className="text-[#E31837]" />
                      )}
                      <span
                        className={`px-2 py-0.5 rounded border font-mono text-xs font-bold ${statusClasses(
                          secretResult.status
                        )}`}
                      >
                        {secretResult.status === 0
                          ? 'NETWORK ERROR'
                          : secretResult.status === 401
                            ? '401 UNAUTHORIZED'
                            : `HTTP ${secretResult.status}`}
                      </span>
                    </div>
                    {secretResult.time !== null && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A6A9B0] tabular-nums">
                        <Clock size={12} />
                        {secretResult.time} ms
                      </span>
                    )}
                  </div>

                  {secretResult.secretMessage && (
                    <div className="px-3 py-2.5 rounded bg-[#24B47E]/10 border border-[#24B47E]/30">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#24B47E] mb-0.5">
                        Verified Secret Payload
                      </div>
                      <div className="text-sm font-medium text-[#FFF9EF]">
                        {secretResult.secretMessage}
                      </div>
                    </div>
                  )}

                  <pre className="text-xs sm:text-sm font-mono text-[#F5EBD8] whitespace-pre-wrap break-words leading-relaxed">
                    {secretResult.body}
                  </pre>
                </div>
              ) : (
                <div className="m-auto text-xs font-mono text-[#A6A9B0]">
                  Enter credentials to query GET /secret...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
