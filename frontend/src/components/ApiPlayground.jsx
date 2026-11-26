import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Lock, Loader2, Clock, CheckCircle2, XCircle, Eye, EyeOff, RotateCcw } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionHeader from './ui/SectionHeader'
import MagneticButton from './ui/MagneticButton'

// UTF-8 safe Basic Auth Base64 encoder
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
  const prefersReducedMotion = useReducedMotion()

  // Public GET / state
  const [helloLoading, setHelloLoading] = useState(false)
  const [helloResult, setHelloResult] = useState(null)

  // Protected GET /secret state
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
        headers: {
          Accept: 'application/json',
        },
      })
      const elapsed = Math.round(performance.now() - start)
      const contentType = res.headers.get('content-type') || ''
      const rawText = await res.text()

      if (contentType.includes('text/html')) {
        setHelloResult({
          status: 502,
          ok: false,
          time: elapsed,
          contentType: 'text/plain',
          body: 'Received HTML instead of API response. Ensure the Node.js backend is running on port 3000.',
        })
        return
      }

      setHelloResult({
        status: res.status,
        ok: res.ok,
        time: elapsed,
        contentType,
        body: formatPayload(rawText, contentType),
      })
    } catch (err) {
      setHelloResult({
        status: 0,
        ok: false,
        time: null,
        contentType: 'error',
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

      const res = await fetch('/secret', {
        method: 'GET',
        headers,
      })
      const elapsed = Math.round(performance.now() - start)
      const contentType = res.headers.get('content-type') || ''
      const rawText = await res.text()

      let parsedMessage = null
      if (contentType.includes('application/json')) {
        try {
          const parsed = JSON.parse(rawText)
          if (res.ok && parsed.message) parsedMessage = parsed.message
        } catch {
          // ignore parse error and display raw payload
        }
      }

      setSecretResult({
        status: res.status,
        ok: res.ok,
        time: elapsed,
        contentType,
        secretMessage: parsedMessage,
        body: formatPayload(rawText, contentType),
      })
    } catch (err) {
      setSecretResult({
        status: 0,
        ok: false,
        time: null,
        contentType: 'error',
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

  const getStatusBadgeClasses = (status) => {
    if (status >= 200 && status < 300) {
      return 'bg-[#24B47E]/15 text-[#24B47E] border-[#24B47E]/40'
    }
    return 'bg-[#E31837]/15 text-[#E31837] border-[#E31837]/40'
  }

  return (
    <section id="api-playground" className="py-20 md:py-28 relative bg-[#091326]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="API Playground"
          title="Live Backend Endpoint Inspector"
          subtitle="Execute real HTTP requests directly against the running Express.js server."
        />

        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Public GET / */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-[#101C36] border border-[#263754]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#24B47E]/15 border border-[#24B47E]/30 text-[#24B47E] font-mono text-sm font-bold">
                  <span className="text-xs uppercase">GET</span>
                  <span>/</span>
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#A6A9B0]">
                  Public Endpoint
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#FFF9EF] mb-2">Public Greeting Route</h3>
              <p className="text-sm text-[#A6A9B0] mb-6 leading-relaxed">
                Unauthenticated endpoint returning <code className="text-[#F5EBD8]">Hello, world!</code> from the Express server with live latency measurement.
              </p>

              <div className="rounded-xl bg-[#091326] border border-[#263754] px-4 py-3 mb-6 font-mono text-xs text-[#A6A9B0] flex items-center justify-between">
                <span>GET / HTTP/1.1</span>
                <span className="text-[#F5EBD8]">Accept: application/json</span>
              </div>

              <MagneticButton
                type="button"
                onClick={handlePublicRequest}
                disabled={helloLoading}
                className="w-full flex items-center justify-center gap-2.5 bg-[#E31837] text-[#FFF9EF] hover:bg-[#c81530] rounded-lg px-6 py-3.5 font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-6 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
              >
                {helloLoading ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Send size={17} />
                )}
                {helloLoading ? 'Sending Request...' : 'Send Request'}
              </MagneticButton>
            </div>

            {/* Live Response Area */}
            <div
              aria-live="polite"
              className="rounded-xl bg-[#091326] border border-[#263754] p-4 min-h-[168px] flex flex-col justify-between"
            >
              {helloResult ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#263754]">
                    <div className="flex items-center gap-2">
                      {helloResult.ok ? (
                        <CheckCircle2 size={16} className="text-[#24B47E]" />
                      ) : (
                        <XCircle size={16} className="text-[#E31837]" />
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded border font-mono text-xs font-bold ${getStatusBadgeClasses(
                          helloResult.status
                        )}`}
                      >
                        {helloResult.status === 0 ? 'NETWORK ERROR' : `HTTP ${helloResult.status}`}
                      </span>
                    </div>
                    {helloResult.time !== null && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A6A9B0]">
                        <Clock size={12} className="text-[#E31837]" />
                        {helloResult.time} ms
                      </span>
                    )}
                  </div>
                  <pre className="text-xs sm:text-sm font-mono text-[#FFF9EF] whitespace-pre-wrap break-words leading-relaxed">
                    {helloResult.body}
                  </pre>
                </>
              ) : (
                <div className="m-auto text-center py-6">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                    Awaiting Request
                  </div>
                  <p className="text-xs text-[#A6A9B0]/80">
                    Click &ldquo;Send Request&rdquo; to query the live Node.js server.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Card 2: Protected GET /secret */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08, type: 'spring', stiffness: 100, damping: 20 }}
            className="flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-[#101C36] border border-[#263754]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#E31837]/15 border border-[#E31837]/30 text-[#E31837] font-mono text-sm font-bold">
                  <Lock size={14} />
                  <span className="text-xs uppercase">GET</span>
                  <span>/secret</span>
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#A6A9B0]">
                  HTTP Basic Auth
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#FFF9EF] mb-2">Protected Secret Endpoint</h3>
              <p className="text-sm text-[#A6A9B0] mb-5 leading-relaxed">
                Supplies an <code className="text-[#F5EBD8]">Authorization: Basic</code> header verified on the server against runtime environment credentials.
              </p>

              <form onSubmit={handleSecretSubmit} className="space-y-4 mb-6">
                <div>
                  <label
                    htmlFor="basic-auth-username"
                    className="block text-xs font-mono uppercase tracking-wider text-[#F5EBD8] mb-1.5"
                  >
                    Username
                  </label>
                  <input
                    id="basic-auth-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-[#091326] border border-[#263754] rounded-lg px-4 py-3 text-[#FFF9EF] placeholder-[#A6A9B0]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#E31837] focus:border-[#E31837] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="basic-auth-password"
                    className="block text-xs font-mono uppercase tracking-wider text-[#F5EBD8] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="basic-auth-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#091326] border border-[#263754] rounded-lg pl-4 pr-11 py-3 text-[#FFF9EF] placeholder-[#A6A9B0]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#E31837] focus:border-[#E31837] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#A6A9B0] hover:text-[#F5EBD8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] rounded"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <MagneticButton
                    type="submit"
                    disabled={secretLoading}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#E31837] text-[#FFF9EF] hover:bg-[#c81530] rounded-lg px-5 py-3.5 font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
                  >
                    {secretLoading ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <Lock size={17} />
                    )}
                    {secretLoading ? 'Authenticating...' : 'Authenticate'}
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={resetSecretForm}
                    className="px-4 py-3.5 rounded-lg border border-[#263754] bg-[#091326] text-[#A6A9B0] hover:text-[#F5EBD8] hover:border-[#F5EBD8]/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                    aria-label="Clear credentials and response"
                    title="Clear"
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>
              </form>
            </div>

            {/* Protected Response Area */}
            <div
              aria-live="polite"
              className="rounded-xl bg-[#091326] border border-[#263754] p-4 min-h-[168px] flex flex-col justify-between"
            >
              {secretResult ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#263754]">
                    <div className="flex items-center gap-2">
                      {secretResult.ok ? (
                        <CheckCircle2 size={16} className="text-[#24B47E]" />
                      ) : (
                        <XCircle size={16} className="text-[#E31837]" />
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded border font-mono text-xs font-bold ${getStatusBadgeClasses(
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
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A6A9B0]">
                        <Clock size={12} className="text-[#E31837]" />
                        {secretResult.time} ms
                      </span>
                    )}
                  </div>

                  {secretResult.secretMessage && (
                    <div className="p-3 rounded-lg bg-[#24B47E]/10 border border-[#24B47E]/30">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#24B47E] mb-1">
                        Verified Secret Payload
                      </div>
                      <div className="text-sm font-medium text-[#FFF9EF] break-words">
                        {secretResult.secretMessage}
                      </div>
                    </div>
                  )}

                  <pre className="text-xs sm:text-sm font-mono text-[#F5EBD8] whitespace-pre-wrap break-words leading-relaxed">
                    {secretResult.body}
                  </pre>
                </div>
              ) : (
                <div className="m-auto text-center py-6">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#A6A9B0] mb-1">
                    Credentials Required
                  </div>
                  <p className="text-xs text-[#A6A9B0]/80">
                    Submit HTTP Basic Auth credentials configured on the backend server.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
