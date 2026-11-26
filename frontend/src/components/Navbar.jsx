import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, BookOpen } from 'lucide-react'
import { useScrollspy } from '../hooks/useScrollspy'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SITE_CONFIG } from '../config/site'

const navLinks = [
  { label: 'Overview', href: 'overview' },
  { label: 'Architecture', href: 'architecture' },
  { label: 'API Playground', href: 'api-playground' },
  { label: 'Deployment', href: 'deployment' },
  { label: 'Documentation', href: 'documentation' },
]

const sectionIds = ['overview', 'architecture', 'api-playground', 'deployment', 'documentation']

export default function Navbar({ onOpenDocs }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useScrollspy(sectionIds, 130)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const scrollTo = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#091326]/95 backdrop-blur-md border-b border-[#263754]'
            : 'bg-[#091326]/60 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <nav aria-label="Primary Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Wordmark */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
              }}
              className="inline-flex items-center gap-2 text-base sm:text-lg font-bold tracking-[-0.02em] text-[#FFF9EF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] rounded px-1"
            >
              <span>
                NODE<span className="text-[#E31837]">//</span>DEPLOY
              </span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = activeId === link.href
                return (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className={`relative py-5 text-[13px] font-medium tracking-wide transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                      isActive ? 'text-[#FFF9EF]' : 'text-[#A6A9B0] hover:text-[#F5EBD8]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E31837]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {onOpenDocs && (
                <button
                  type="button"
                  onClick={onOpenDocs}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono text-[#F5EBD8] border border-[#263754] hover:border-[#F5EBD8]/50 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                >
                  <BookOpen size={13} className="text-[#E31837]" />
                  Runbook
                </button>
              )}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#E31837] text-[#FFF9EF] text-xs font-semibold tracking-wide hover:bg-[#c81530] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
              >
                GitHub
                <ArrowUpRight size={14} />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-md border border-[#263754] text-[#F5EBD8] hover:border-[#E31837] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="fixed inset-0 z-40 bg-[#091326] lg:hidden flex flex-col justify-between pt-20 pb-8 px-6 border-t border-[#263754]"
          >
            <div className="divide-y divide-[#263754] border-y border-[#263754]">
              {navLinks.map((link, i) => {
                const isActive = activeId === link.href
                return (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className={`w-full flex items-center justify-between py-4 text-left transition-colors ${
                      isActive ? 'text-[#FFF9EF]' : 'text-[#A6A9B0]'
                    }`}
                  >
                    <span className="text-lg font-semibold tracking-tight">{link.label}</span>
                    <span className="text-xs font-mono text-[#E31837]">0{i + 1}</span>
                  </button>
                )
              })}
            </div>

            <div className="space-y-3 pt-6">
              {onOpenDocs && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenDocs()
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#263754] bg-[#101C36] text-[#F5EBD8] text-sm font-medium"
                >
                  <BookOpen size={15} className="text-[#E31837]" />
                  Open Operations Runbook
                </button>
              )}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#E31837] text-[#FFF9EF] text-sm font-semibold"
              >
                View GitHub Repository
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
