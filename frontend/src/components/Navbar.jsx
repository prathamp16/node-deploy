import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ExternalLink, BookOpen } from 'lucide-react'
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
  const activeId = useScrollspy(sectionIds, 140)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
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
      <motion.header
        initial={prefersReducedMotion ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 22 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#091326]/95 backdrop-blur-md border-b border-[#263754]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav aria-label="Primary Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Wordmark */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
              }}
              className="group inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-[#FFF9EF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] rounded-md px-1"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-[#E31837] transition-transform group-hover:scale-125" />
              <span>
                NODE<span className="text-[#E31837]">//</span>DEPLOY
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.href
                return (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                      isActive ? 'text-[#FFF9EF]' : 'text-[#A6A9B0] hover:text-[#F5EBD8]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#101C36] border border-[#263754]"
                        aria-hidden="true"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute left-3 right-3 -bottom-[1px] h-[2px] bg-[#E31837] rounded-full"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-2.5">
              {onOpenDocs && (
                <button
                  type="button"
                  onClick={onOpenDocs}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider text-[#F5EBD8] bg-[#101C36] border border-[#263754] hover:border-[#F5EBD8]/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                >
                  <BookOpen size={14} className="text-[#E31837]" />
                  Docs Guide
                </button>
              )}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E31837] text-[#FFF9EF] text-sm font-medium hover:bg-[#c81530] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD8]"
              >
                GitHub
                <ExternalLink size={14} />
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg border border-[#263754] bg-[#101C36] text-[#F5EBD8] hover:border-[#E31837] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-40 bg-[#091326]/98 backdrop-blur-md lg:hidden flex flex-col justify-between pt-24 pb-10 px-6"
          >
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#A6A9B0] mb-4">
                Navigation
              </div>
              {navLinks.map((link, i) => {
                const isActive = activeId === link.href
                return (
                  <motion.button
                    key={link.href}
                    type="button"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, type: 'spring', stiffness: 160, damping: 22 }}
                    onClick={() => scrollTo(link.href)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-left transition-colors ${
                      isActive
                        ? 'bg-[#101C36] border-[#E31837] text-[#FFF9EF]'
                        : 'bg-[#101C36]/60 border-[#263754] text-[#F5EBD8] hover:border-[#F5EBD8]/40'
                    }`}
                  >
                    <span className="text-lg font-semibold">{link.label}</span>
                    <span className="text-xs font-mono text-[#E31837]">0{i + 1}</span>
                  </motion.button>
                )
              })}
            </div>

            <div className="space-y-3 pt-6 border-t border-[#263754]">
              {onOpenDocs && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenDocs()
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#263754] bg-[#101C36] text-[#F5EBD8] font-medium"
                >
                  <BookOpen size={16} className="text-[#E31837]" />
                  Open Full Setup Guide
                </button>
              )}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#E31837] text-[#FFF9EF] font-medium"
              >
                View GitHub Repository
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
