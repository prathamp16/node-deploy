import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Copy, Check, Terminal, ShieldAlert, Cloud } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

function CopyBlock({ label, code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <div className="rounded-xl border border-[#263754] bg-[#091326] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#263754] bg-[#101C36]">
        <span className="text-xs font-mono text-[#F5EBD8]">{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A6A9B0] hover:text-[#FFF9EF] transition-colors cursor-pointer"
        >
          {copied ? <Check size={13} className="text-[#24B47E]" /> : <Copy size={13} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono text-[#F5EBD8] overflow-x-auto leading-relaxed">
        {code}
      </pre>
    </div>
  )
}

export default function DocsDrawer({ open, onClose }) {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="docs-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#091326]/80 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="relative z-10 w-full max-w-2xl h-full bg-[#101C36] border-l border-[#263754] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#263754] bg-[#091326]">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E31837] mb-1">
                  Operations Manual
                </div>
                <h2 id="docs-drawer-title" className="text-xl font-bold text-[#FFF9EF]">
                  Deployment &amp; Configuration Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg border border-[#263754] bg-[#101C36] text-[#F5EBD8] hover:border-[#E31837] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                aria-label="Close documentation drawer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#FFF9EF]">
                  <Terminal size={16} className="text-[#E31837]" />
                  1. Local Development &amp; Verification
                </div>
                <CopyBlock
                  label="Local Commands"
                  code={`# Install dependencies\nnpm install && cd frontend && npm install && cd ..\n\n# Build frontend bundle & start Node.js server\ncd frontend && npm run build && cd ..\nnpm start\n\n# Verify endpoints\ncurl -i http://localhost:3000/\ncurl -i -u "<USERNAME>:<PASSWORD>" http://localhost:3000/secret`}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#FFF9EF]">
                  <Cloud size={16} className="text-[#E31837]" />
                  2. Docker Build &amp; Run (Runtime Env Injection)
                </div>
                <CopyBlock
                  label="Docker CLI"
                  code={`# Build multi-stage production image (.env excluded)\ndocker build -t node-deploy .\n\n# Run container passing secrets at runtime only\ndocker run -d \\\n  --name node-deploy \\\n  -p 3000:3000 \\\n  -e SECRET_MESSAGE="your_secret_message" \\\n  -e USERNAME="your_username" \\\n  -e PASSWORD="your_password" \\\n  node-deploy`}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#FFF9EF]">
                  <ShieldAlert size={16} className="text-[#E31837]" />
                  3. Required GitHub Actions Secrets for GCP Deployment
                </div>
                <div className="rounded-xl border border-[#263754] bg-[#091326] overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#101C36] border-b border-[#263754] font-mono text-[#A6A9B0]">
                      <tr>
                        <th className="px-4 py-3">Secret Key</th>
                        <th className="px-4 py-3">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#263754] text-[#F5EBD8]">
                      {[
                        ['GCP_HOST', 'Public IP or DNS hostname of your Compute Engine VM'],
                        ['GCP_USERNAME', 'SSH Linux username on the Ubuntu VM'],
                        ['GCP_SSH_KEY', 'Private SSH key matching the VM authorized_keys'],
                        ['APP_USERNAME', 'HTTP Basic Auth username for GET /secret'],
                        ['APP_PASSWORD', 'HTTP Basic Auth password for GET /secret'],
                        ['SECRET_MESSAGE', 'Secret payload returned after authentication'],
                      ].map(([key, desc]) => (
                        <tr key={key}>
                          <td className="px-4 py-3 font-mono text-[#E31837] font-semibold whitespace-nowrap">
                            {key}
                          </td>
                          <td className="px-4 py-3 text-[#A6A9B0]">{desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
